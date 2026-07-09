package com.krishisheba.iam.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.iam.entity.Permission;
import com.krishisheba.iam.entity.Role;
import com.krishisheba.iam.entity.RolePermission;
import com.krishisheba.iam.entity.User;
import com.krishisheba.iam.entity.UserRole;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class IamDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Role> findRoles() {
        return entityManager.createQuery("select r from Role r order by r.id desc", Role.class).getResultList();
    }

    public Role findRole(Long id) {
        Role role = entityManager.find(Role.class, id);
        if (role == null) {
            throw new ResourceNotFoundException("Role not found with id " + id);
        }
        return role;
    }

    public List<Permission> findPermissions() {
        return entityManager.createQuery("select p from Permission p order by p.id desc", Permission.class).getResultList();
    }

    public Permission findPermission(Long id) {
        Permission permission = entityManager.find(Permission.class, id);
        if (permission == null) {
            throw new ResourceNotFoundException("Permission not found with id " + id);
        }
        return permission;
    }

    public List<RolePermission> findRolePermissions() {
        return entityManager.createQuery(
                "select rp from RolePermission rp left join fetch rp.role left join fetch rp.permission order by rp.id asc",
                RolePermission.class)
                .getResultList();
    }

    public List<RolePermission> findRolePermissions(Long roleId, Long permissionId) {
        return entityManager.createQuery(
                """
                select rp
                from RolePermission rp
                left join fetch rp.role
                left join fetch rp.permission
                where (:roleId is null or rp.role.id = :roleId)
                  and (:permissionId is null or rp.permission.id = :permissionId)
                order by rp.id asc
                """,
                RolePermission.class)
                .setParameter("roleId", roleId)
                .setParameter("permissionId", permissionId)
                .getResultList();
    }

    public RolePermission findRolePermission(Long id) {
        List<RolePermission> results = entityManager.createQuery(
                """
                select rp
                from RolePermission rp
                left join fetch rp.role
                left join fetch rp.permission
                where rp.id = :id
                """,
                RolePermission.class)
                .setParameter("id", id)
                .getResultList();
        if (results.isEmpty()) {
            throw new ResourceNotFoundException("Role permission not found with id " + id);
        }
        return results.get(0);
    }

    public RolePermission findRolePermissionByRoleAndPermission(Long roleId, Long permissionId) {
        List<RolePermission> results = entityManager.createQuery(
                """
                select rp
                from RolePermission rp
                left join fetch rp.role
                left join fetch rp.permission
                where rp.role.id = :roleId and rp.permission.id = :permissionId
                """,
                RolePermission.class)
                .setParameter("roleId", roleId)
                .setParameter("permissionId", permissionId)
                .getResultList();
        return results.isEmpty() ? null : results.get(0);
    }

    public List<User> findUsers() {
        return entityManager.createQuery("select u from IamUser u order by u.id desc", User.class).getResultList();
    }

    public User findUser(Long id) {
        User user = entityManager.find(User.class, id);
        if (user == null) {
            throw new ResourceNotFoundException("User not found with id " + id);
        }
        return user;
    }

    public User findUserByEmail(String email) {
        User user = findUserByEmailOrNull(email);
        if (user == null) {
            throw new ResourceNotFoundException("User not found with email " + email);
        }
        return user;
    }

    public User findUserByEmailOrNull(String email) {
        List<User> results = entityManager.createQuery(
                "select u from IamUser u where lower(u.email) = lower(:email)",
                User.class)
                .setParameter("email", email)
                .getResultList();
        return results.isEmpty() ? null : results.get(0);
    }

    public List<UserRole> findUserRoles(Long userId, Long roleId) {
        return entityManager.createQuery(
                """
                select ur
                from UserRole ur
                left join fetch ur.user
                left join fetch ur.role
                where (:userId is null or ur.user.id = :userId)
                  and (:roleId is null or ur.role.id = :roleId)
                order by ur.id asc
                """,
                UserRole.class)
                .setParameter("userId", userId)
                .setParameter("roleId", roleId)
                .getResultList();
    }

    public List<String> findRoleCodesByUserId(Long userId) {
        return entityManager.createQuery(
                """
                select distinct r.code
                from UserRole ur
                join ur.role r
                where ur.user.id = :userId
                order by r.code asc
                """,
                String.class)
                .setParameter("userId", userId)
                .getResultList();
    }

    public List<String> findPermissionCodesByUserId(Long userId) {
        return entityManager.createQuery(
                """
                select distinct p.code
                from UserRole ur
                join ur.role r
                join RolePermission rp on rp.role.id = r.id
                join rp.permission p
                where ur.user.id = :userId
                order by p.code asc
                """,
                String.class)
                .setParameter("userId", userId)
                .getResultList();
    }

    public UserRole findUserRole(Long id) {
        List<UserRole> results = entityManager.createQuery(
                """
                select ur
                from UserRole ur
                left join fetch ur.user
                left join fetch ur.role
                where ur.id = :id
                """,
                UserRole.class)
                .setParameter("id", id)
                .getResultList();
        if (results.isEmpty()) {
            throw new ResourceNotFoundException("User role not found with id " + id);
        }
        return results.get(0);
    }

    public UserRole findUserRoleByUserAndRole(Long userId, Long roleId) {
        List<UserRole> results = entityManager.createQuery(
                """
                select ur
                from UserRole ur
                left join fetch ur.user
                left join fetch ur.role
                where ur.user.id = :userId and ur.role.id = :roleId
                """,
                UserRole.class)
                .setParameter("userId", userId)
                .setParameter("roleId", roleId)
                .getResultList();
        return results.isEmpty() ? null : results.get(0);
    }

    public boolean hasRolePermissionsByRoleId(Long roleId) {
        Long count = entityManager.createQuery(
                "select count(rp.id) from RolePermission rp where rp.role.id = :roleId",
                Long.class)
                .setParameter("roleId", roleId)
                .getSingleResult();
        return count != null && count > 0;
    }

    public boolean hasRolePermissionsByPermissionId(Long permissionId) {
        Long count = entityManager.createQuery(
                "select count(rp.id) from RolePermission rp where rp.permission.id = :permissionId",
                Long.class)
                .setParameter("permissionId", permissionId)
                .getSingleResult();
        return count != null && count > 0;
    }

    public boolean hasUserRolesByRoleId(Long roleId) {
        Long count = entityManager.createQuery(
                "select count(ur.id) from UserRole ur where ur.role.id = :roleId",
                Long.class)
                .setParameter("roleId", roleId)
                .getSingleResult();
        return count != null && count > 0;
    }

    @Transactional
    public <T> T save(T entity) {
        entityManager.persist(entity);
        return entity;
    }

    @Transactional
    public <T> T update(T entity) {
        return entityManager.merge(entity);
    }

    @Transactional
    public void delete(Object entity) {
        entityManager.remove(entityManager.contains(entity) ? entity : entityManager.merge(entity));
    }

    @Transactional
    public void deleteRolePermissionsByRoleId(Long roleId) {
        entityManager.createQuery("delete from RolePermission rp where rp.role.id = :roleId")
                .setParameter("roleId", roleId)
                .executeUpdate();
    }

    @Transactional
    public void deleteRolePermissionsByPermissionId(Long permissionId) {
        entityManager.createQuery("delete from RolePermission rp where rp.permission.id = :permissionId")
                .setParameter("permissionId", permissionId)
                .executeUpdate();
    }

    @Transactional
    public void deleteUserRolesByRoleId(Long roleId) {
        entityManager.createQuery("delete from UserRole ur where ur.role.id = :roleId")
                .setParameter("roleId", roleId)
                .executeUpdate();
    }

    @Transactional
    public void deleteUserRolesByUserId(Long userId) {
        entityManager.createQuery("delete from UserRole ur where ur.user.id = :userId")
                .setParameter("userId", userId)
                .executeUpdate();
    }
}
