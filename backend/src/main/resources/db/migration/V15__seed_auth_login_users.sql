INSERT INTO roles (code, name, description, is_system_role, status, created_at, updated_at)
SELECT 'BUYER_COMPANY_STAFF', 'Buyer Company Staff', 'Buyer company operational user role', b'1', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE code = 'BUYER_COMPANY_STAFF');

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.id, p.id, CURRENT_TIMESTAMP
FROM roles r
JOIN permissions p ON p.code = 'COMPANY_ACCESS'
WHERE r.code = 'BUYER_COMPANY_STAFF'
AND NOT EXISTS (
    SELECT 1 FROM role_permissions rp
    WHERE rp.role_id = r.id AND rp.permission_id = p.id
);

INSERT INTO users (user_code, full_name, email, phone, password_hash, user_type, status, created_at, updated_at)
SELECT 'USR-ADM-002', 'Tanvir Hasan', 'tanvir@krishisheba.local', '+8801700000003', NULL, 'PLATFORM', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM users WHERE user_code = 'USR-ADM-002');

INSERT INTO users (user_code, full_name, email, phone, password_hash, user_type, status, created_at, updated_at)
SELECT 'USR-BUY-021', 'Nabila Rahman', 'nabila@greenfield.local', '+8801700000004', NULL, 'BUYER_COMPANY', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM users WHERE user_code = 'USR-BUY-021');

INSERT INTO user_roles (user_id, role_id, created_at)
SELECT u.id, r.id, CURRENT_TIMESTAMP
FROM users u
JOIN roles r ON r.code = 'ADMIN_STAFF'
WHERE u.user_code = 'USR-ADM-002'
AND NOT EXISTS (
    SELECT 1 FROM user_roles ur
    WHERE ur.user_id = u.id AND ur.role_id = r.id
);

INSERT INTO user_roles (user_id, role_id, created_at)
SELECT u.id, r.id, CURRENT_TIMESTAMP
FROM users u
JOIN roles r ON r.code = 'BUYER_COMPANY_STAFF'
WHERE u.user_code = 'USR-BUY-021'
AND NOT EXISTS (
    SELECT 1 FROM user_roles ur
    WHERE ur.user_id = u.id AND ur.role_id = r.id
);
