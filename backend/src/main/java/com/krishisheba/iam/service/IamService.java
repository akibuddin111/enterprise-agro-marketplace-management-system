package com.krishisheba.iam.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.krishisheba.common.exception.BusinessException;
import com.krishisheba.iam.dao.IamDao;
import com.krishisheba.iam.dto.PermissionMatrixResponse;
import com.krishisheba.iam.dto.PermissionRequest;
import com.krishisheba.iam.dto.PermissionResponse;
import com.krishisheba.iam.dto.RoleRequest;
import com.krishisheba.iam.dto.RolePermissionRequest;
import com.krishisheba.iam.dto.RolePermissionResponse;
import com.krishisheba.iam.dto.RoleResponse;
import com.krishisheba.iam.dto.UserRequest;
import com.krishisheba.iam.dto.UserRoleRequest;
import com.krishisheba.iam.dto.UserRoleResponse;
import com.krishisheba.iam.dto.UserResponse;
import com.krishisheba.iam.entity.Permission;
import com.krishisheba.iam.entity.Role;
import com.krishisheba.iam.entity.RolePermission;
import com.krishisheba.iam.entity.User;
import com.krishisheba.iam.entity.UserRole;
import com.krishisheba.iam.mapper.IamMapper;

@Service
public class IamService {

    private final IamDao iamDao;
    private final IamMapper mapper;
    private final PasswordEncoder passwordEncoder;

    public IamService(IamDao iamDao, IamMapper mapper, PasswordEncoder passwordEncoder) {
        this.iamDao = iamDao;
        this.mapper = mapper;
        this.passwordEncoder = passwordEncoder;
    }

    public List<RoleResponse> getRoles() {
        return iamDao.findRoles().stream().map(mapper::toResponse).toList();
    }

    public RoleResponse getRole(Long id) {
        return mapper.toResponse(iamDao.findRole(id));
    }

    public RoleResponse createRole(RoleRequest request) {
        return mapper.toResponse(iamDao.save(mapper.toRole(request)));
    }

    public RoleResponse updateRole(Long id, RoleRequest request) {
        Role role = iamDao.findRole(id);
        mapper.updateRole(role, request);
        iamDao.update(role);
        return mapper.toResponse(role);
    }

    public void deleteRole(Long id) {
        Role role = iamDao.findRole(id);
        if (Boolean.TRUE.equals(role.getSystemRole())) {
            throw new BusinessException("System roles cannot be deleted.");
        }
        if (iamDao.hasRolePermissionsByRoleId(id) || iamDao.hasUserRolesByRoleId(id)) {
            throw new BusinessException("Remove role-permission and user-role assignments before deleting this role.");
        }
        iamDao.delete(role);
    }

    public List<PermissionResponse> getPermissions() {
        return iamDao.findPermissions().stream().map(mapper::toResponse).toList();
    }

    public PermissionResponse getPermission(Long id) {
        return mapper.toResponse(iamDao.findPermission(id));
    }

    public PermissionResponse createPermission(PermissionRequest request) {
        return mapper.toResponse(iamDao.save(mapper.toPermission(request)));
    }

    public PermissionResponse updatePermission(Long id, PermissionRequest request) {
        Permission permission = iamDao.findPermission(id);
        mapper.updatePermission(permission, request);
        iamDao.update(permission);
        return mapper.toResponse(permission);
    }

    public void deletePermission(Long id) {
        if (iamDao.hasRolePermissionsByPermissionId(id)) {
            throw new BusinessException("Remove role-permission assignments before deleting this permission.");
        }
        iamDao.delete(iamDao.findPermission(id));
    }

    public List<PermissionMatrixResponse> getPermissionMatrix() {
        List<Permission> permissions = iamDao.findPermissions();
        Map<Long, List<String>> coverageByPermissionId = iamDao.findRolePermissions().stream()
                .collect(Collectors.groupingBy(
                        rp -> rp.getPermission().getId(),
                        Collectors.mapping(rp -> rp.getRole().getCode(), Collectors.toList())));
        return permissions.stream()
                .map(permission -> mapper.toMatrixResponse(permission, coverageByPermissionId.getOrDefault(permission.getId(), List.of())))
                .toList();
    }

    public List<UserResponse> getUsers() {
        return iamDao.findUsers().stream().map(mapper::toResponse).toList();
    }

    public UserResponse getUser(Long id) {
        return mapper.toResponse(iamDao.findUser(id));
    }

    public UserResponse createUser(UserRequest request) {
        User user = mapper.toUser(request);
        applyPassword(user, request.passwordHash());
        return mapper.toResponse(iamDao.save(user));
    }

    public UserResponse updateUser(Long id, UserRequest request) {
        User user = iamDao.findUser(id);
        mapper.updateUser(user, request);
        applyPassword(user, request.passwordHash());
        iamDao.update(user);
        return mapper.toResponse(user);
    }

    public void deleteUser(Long id) {
        iamDao.deleteUserRolesByUserId(id);
        iamDao.delete(iamDao.findUser(id));
    }

    public List<RolePermissionResponse> getRolePermissions(Long roleId, Long permissionId) {
        return iamDao.findRolePermissions(roleId, permissionId).stream().map(mapper::toResponse).toList();
    }

    public RolePermissionResponse createRolePermission(RolePermissionRequest request) {
        RolePermission existing = iamDao.findRolePermissionByRoleAndPermission(request.roleId(), request.permissionId());
        if (existing != null) {
            return mapper.toResponse(existing);
        }
        RolePermission rolePermission = new RolePermission();
        rolePermission.setRole(iamDao.findRole(request.roleId()));
        rolePermission.setPermission(iamDao.findPermission(request.permissionId()));
        return mapper.toResponse(iamDao.save(rolePermission));
    }

    public void deleteRolePermission(Long id) {
        iamDao.delete(iamDao.findRolePermission(id));
    }

    public List<UserRoleResponse> getUserRoles(Long userId, Long roleId) {
        return iamDao.findUserRoles(userId, roleId).stream().map(mapper::toResponse).toList();
    }

    public UserRoleResponse createUserRole(UserRoleRequest request) {
        UserRole existing = iamDao.findUserRoleByUserAndRole(request.userId(), request.roleId());
        if (existing != null) {
            return mapper.toResponse(existing);
        }
        UserRole userRole = new UserRole();
        userRole.setUser(iamDao.findUser(request.userId()));
        userRole.setRole(iamDao.findRole(request.roleId()));
        return mapper.toResponse(iamDao.save(userRole));
    }

    public void deleteUserRole(Long id) {
        iamDao.delete(iamDao.findUserRole(id));
    }

    private void applyPassword(User user, String passwordValue) {
        if (passwordValue == null || passwordValue.isBlank()) {
            return;
        }
        if (passwordValue.startsWith("$2a$") || passwordValue.startsWith("$2b$") || passwordValue.startsWith("$2y$")) {
            user.setPasswordHash(passwordValue);
            return;
        }
        user.setPasswordHash(passwordEncoder.encode(passwordValue));
    }
}
