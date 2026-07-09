INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'CATALOG_ACCESS', 'Catalog Access', 'CATALOG', 'Access catalog management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'CATALOG_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'PRODUCT_ACCESS', 'Product Access', 'PRODUCT', 'Access product management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'PRODUCT_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'INVENTORY_ACCESS', 'Inventory Access', 'INVENTORY', 'Access inventory management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'INVENTORY_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'CART_ACCESS', 'Cart Access', 'CART', 'Access cart management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'CART_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'QUOTATION_ACCESS', 'Quotation Access', 'QUOTATION', 'Access quotation management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'QUOTATION_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'ORDER_ACCESS', 'Order Access', 'ORDER', 'Access order management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'ORDER_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'INVOICE_ACCESS', 'Invoice Access', 'INVOICE', 'Access invoice management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'INVOICE_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'PAYMENT_ACCESS', 'Payment Access', 'PAYMENT', 'Access payment management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'PAYMENT_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'SHIPMENT_ACCESS', 'Shipment Access', 'SHIPMENT', 'Access shipment management module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'SHIPMENT_ACCESS');

INSERT INTO permissions (code, name, module_name, description, status, created_at, updated_at)
SELECT 'WORKFLOW_ACCESS', 'Workflow Access', 'WORKFLOW', 'Access workflow approval module', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM permissions WHERE code = 'WORKFLOW_ACCESS');

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.id, p.id, CURRENT_TIMESTAMP
FROM roles r
JOIN permissions p ON p.code IN (
    'IAM_ACCESS', 'COMPANY_ACCESS', 'VENDOR_ACCESS', 'CATALOG_ACCESS', 'PRODUCT_ACCESS',
    'INVENTORY_ACCESS', 'CART_ACCESS', 'QUOTATION_ACCESS', 'ORDER_ACCESS',
    'INVOICE_ACCESS', 'PAYMENT_ACCESS', 'SHIPMENT_ACCESS', 'WORKFLOW_ACCESS'
)
WHERE r.code = 'SUPER_ADMIN'
AND NOT EXISTS (
    SELECT 1 FROM role_permissions rp
    WHERE rp.role_id = r.id AND rp.permission_id = p.id
);

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.id, p.id, CURRENT_TIMESTAMP
FROM roles r
JOIN permissions p ON p.code IN (
    'IAM_ACCESS', 'COMPANY_ACCESS', 'VENDOR_ACCESS', 'CATALOG_ACCESS', 'PRODUCT_ACCESS',
    'INVENTORY_ACCESS', 'CART_ACCESS', 'QUOTATION_ACCESS', 'ORDER_ACCESS',
    'INVOICE_ACCESS', 'PAYMENT_ACCESS', 'SHIPMENT_ACCESS', 'WORKFLOW_ACCESS'
)
WHERE r.code = 'ADMIN_STAFF'
AND NOT EXISTS (
    SELECT 1 FROM role_permissions rp
    WHERE rp.role_id = r.id AND rp.permission_id = p.id
);

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.id, p.id, CURRENT_TIMESTAMP
FROM roles r
JOIN permissions p ON p.code IN (
    'VENDOR_ACCESS', 'CATALOG_ACCESS', 'PRODUCT_ACCESS', 'INVENTORY_ACCESS',
    'QUOTATION_ACCESS', 'ORDER_ACCESS', 'SHIPMENT_ACCESS'
)
WHERE r.code = 'VENDOR'
AND NOT EXISTS (
    SELECT 1 FROM role_permissions rp
    WHERE rp.role_id = r.id AND rp.permission_id = p.id
);

INSERT INTO role_permissions (role_id, permission_id, created_at)
SELECT r.id, p.id, CURRENT_TIMESTAMP
FROM roles r
JOIN permissions p ON p.code IN (
    'COMPANY_ACCESS', 'CATALOG_ACCESS', 'PRODUCT_ACCESS', 'CART_ACCESS',
    'QUOTATION_ACCESS', 'ORDER_ACCESS', 'INVOICE_ACCESS'
)
WHERE r.code = 'BUYER_COMPANY_STAFF'
AND NOT EXISTS (
    SELECT 1 FROM role_permissions rp
    WHERE rp.role_id = r.id AND rp.permission_id = p.id
);
