package com.krishisheba.iam.mapper;

import java.util.List;

import org.springframework.stereotype.Component;

import com.krishisheba.iam.dto.PermissionMatrixResponse;
import com.krishisheba.iam.dto.PermissionRequest;
import com.krishisheba.iam.dto.PermissionResponse;
import com.krishisheba.iam.dto.RoleRequest;
import com.krishisheba.iam.dto.RolePermissionResponse;
import com.krishisheba.iam.dto.RoleResponse;
import com.krishisheba.iam.dto.UserRequest;
import com.krishisheba.iam.dto.UserRoleResponse;
import com.krishisheba.iam.dto.UserResponse;
import com.krishisheba.iam.entity.Permission;
import com.krishisheba.iam.entity.Role;
import com.krishisheba.iam.entity.RolePermission;
import com.krishisheba.iam.entity.User;
import com.krishisheba.iam.entity.UserRole;

@Component
public class IamMapper {

    public Role toRole(RoleRequest request) {
        Role role = new Role();
        updateRole(role, request);
        return role;
    }

    public void updateRole(Role role, RoleRequest request) {
        role.setCode(valueOrCurrent(request.code(), role.getCode()));
        role.setName(valueOrCurrent(request.name(), role.getName()));
        role.setDescription(request.description());
        role.setSystemRole(request.systemRole() == null ? Boolean.FALSE : request.systemRole());
        role.setStatus(valueOrDefault(request.status(), role.getStatus(), "ACTIVE"));
    }

    public RoleResponse toResponse(Role role) {
        return new RoleResponse(role.getId(), role.getCode(), role.getName(), role.getDescription(),
                role.getSystemRole(), role.getStatus(), role.getCreatedAt(), role.getUpdatedAt());
    }

    public Permission toPermission(PermissionRequest request) {
        Permission permission = new Permission();
        updatePermission(permission, request);
        return permission;
    }

    public void updatePermission(Permission permission, PermissionRequest request) {
        permission.setCode(valueOrCurrent(request.code(), permission.getCode()));
        permission.setName(valueOrCurrent(request.name(), permission.getName()));
        permission.setModuleName(valueOrCurrent(request.moduleName(), permission.getModuleName()));
        permission.setDescription(request.description());
        permission.setStatus(valueOrDefault(request.status(), permission.getStatus(), "ACTIVE"));
    }

    public PermissionResponse toResponse(Permission permission) {
        return new PermissionResponse(permission.getId(), permission.getCode(), permission.getName(),
                permission.getModuleName(), permission.getDescription(), permission.getStatus(),
                permission.getCreatedAt(), permission.getUpdatedAt());
    }

    public PermissionMatrixResponse toMatrixResponse(Permission permission, List<String> roleCoverage) {
        return new PermissionMatrixResponse(permission.getModuleName(), permission.getCode(), roleCoverage);
    }

    public RolePermissionResponse toResponse(RolePermission rolePermission) {
        return new RolePermissionResponse(
                rolePermission.getId(),
                rolePermission.getRole().getId(),
                rolePermission.getRole().getCode(),
                rolePermission.getPermission().getId(),
                rolePermission.getPermission().getCode(),
                rolePermission.getPermission().getModuleName(),
                rolePermission.getCreatedAt());
    }

    public User toUser(UserRequest request) {
        User user = new User();
        updateUser(user, request);
        return user;
    }

    public void updateUser(User user, UserRequest request) {
        user.setUserCode(valueOrCurrent(request.userCode(), user.getUserCode()));
        user.setFullName(valueOrCurrent(request.fullName(), user.getFullName()));
        user.setEmail(valueOrCurrent(request.email(), user.getEmail()));
        user.setPhone(valueOrCurrent(request.phone(), user.getPhone()));
        user.setPasswordHash(valueOrCurrent(request.passwordHash(), user.getPasswordHash()));
        user.setUserType(valueOrDefault(request.userType(), user.getUserType(), "PLATFORM"));
        user.setStatus(valueOrDefault(request.status(), user.getStatus(), "ACTIVE"));
    }

    public UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getUserCode(), user.getFullName(), user.getEmail(),
                user.getPhone(), user.getUserType(), user.getStatus(), user.getCreatedAt(), user.getUpdatedAt());
    }

    public UserRoleResponse toResponse(UserRole userRole) {
        return new UserRoleResponse(
                userRole.getId(),
                userRole.getUser().getId(),
                userRole.getUser().getUserCode(),
                userRole.getUser().getFullName(),
                userRole.getRole().getId(),
                userRole.getRole().getCode(),
                userRole.getRole().getName(),
                userRole.getCreatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String current, String fallback) {
        if (value != null && !value.isBlank()) {
            return value;
        }
        if (current != null && !current.isBlank()) {
            return current;
        }
        return fallback;
    }
}
