ALTER TABLE role_permissions
ADD CONSTRAINT uk_role_permissions_role_permission UNIQUE (role_id, permission_id);

ALTER TABLE user_roles
ADD CONSTRAINT uk_user_roles_user_role UNIQUE (user_id, role_id);
