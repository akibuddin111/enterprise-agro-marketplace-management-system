-- Seed approval workflow data for agricultural marketplace
-- This migration creates approval records for different entities requiring workflow

-- Insert approval for ORD-GDAL-2025-001 (approved order)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-ORD-GDAL-001',
    'ORDER',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001'),
    'ORD-GDAL-2025-001',
    'Admin Buyer',
    'LEVEL_1_FINANCE',
    'APPROVED',
    'Order approved for creditworthy customer. Payment confirmed.',
    'Finance Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-ORD-GDAL-001');

-- Insert second level approval for ORD-GDAL-2025-001
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-ORD-GDAL-002',
    'ORDER',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001'),
    'ORD-GDAL-2025-001',
    'Finance Manager',
    'LEVEL_2_OPERATIONS',
    'APPROVED',
    'Inventory confirmed. Order released for processing.',
    'Operations Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-ORD-GDAL-002');

-- Insert approval for ORD-NFT-2025-001 (approved order)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-ORD-NFT-001',
    'ORDER',
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001'),
    'ORD-NFT-2025-001',
    'Procurement Manager',
    'LEVEL_1_FINANCE',
    'APPROVED',
    'Order approved with partial payment terms. Balance payment arranged.',
    'Finance Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 4 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 4 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 4 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-ORD-NFT-001');

-- Insert pending approval for ORD-GDAL-2025-002 (pending order)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-ORD-GDAL-003',
    'ORDER',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002'),
    'ORD-GDAL-2025-002',
    'Admin Buyer',
    'LEVEL_1_FINANCE',
    'PENDING',
    'Awaiting customer credit verification and payment confirmation.',
    NULL,
    NULL,
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-ORD-GDAL-003');

-- Insert approval for ORD-GDAL-2025-003 (approved and shipped order)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-ORD-GDAL-004',
    'ORDER',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    'ORD-GDAL-2025-003',
    'Admin Buyer',
    'LEVEL_1_FINANCE',
    'APPROVED',
    'Order approved for established customer with good credit history.',
    'Finance Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 11 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 11 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 11 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-ORD-GDAL-004');

-- Insert second level approval for ORD-GDAL-2025-003
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-ORD-GDAL-005',
    'ORDER',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    'ORD-GDAL-2025-003',
    'Finance Manager',
    'LEVEL_2_OPERATIONS',
    'APPROVED',
    'Inventory available. Order processed and shipped.',
    'Operations Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 11 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 11 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 11 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-ORD-GDAL-005');

-- Insert approval for QUOT-GDAL-2025-001 (approved quotation)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-QUOT-GDAL-001',
    'QUOTATION',
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001'),
    'QUOT-GDAL-2025-001',
    'Sales Executive',
    'LEVEL_1_PRICING',
    'APPROVED',
    'Quotation approved with competitive pricing. Volume discount applied.',
    'Pricing Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 15 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 15 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 15 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-QUOT-GDAL-001');

-- Insert approval for QUOT-NFT-2025-001 (approved quotation)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-QUOT-NFT-001',
    'QUOTATION',
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001'),
    'QUOT-NFT-2025-001',
    'Sales Executive',
    'LEVEL_1_PRICING',
    'APPROVED',
    'Bulk quotation approved. Special bulk pricing applied.',
    'Pricing Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 20 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 20 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 20 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-QUOT-NFT-001');

-- Insert pending approval for QUOT-NFT-2025-002 (pending quotation)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-QUOT-NFT-002',
    'QUOTATION',
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002'),
    'QUOT-NFT-2025-002',
    'Sales Executive',
    'LEVEL_1_PRICING',
    'PENDING',
    'Quotation under review. Margin analysis in progress.',
    NULL,
    NULL,
    DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-QUOT-NFT-002');

-- Insert second level pending approval for QUOT-NFT-2025-002
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-QUOT-NFT-003',
    'QUOTATION',
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002'),
    'QUOT-NFT-2025-002',
    'Pricing Manager',
    'LEVEL_2_MANAGEMENT',
    'PENDING',
    'Management approval required for special pricing request.',
    NULL,
    NULL,
    DATE_SUB(CURRENT_DATE(), INTERVAL 4 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 4 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-QUOT-NFT-003');

-- Insert approval for INV-GDAL-2025-001 (approved and paid invoice)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-INV-GDAL-001',
    'INVOICE',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001'),
    'INV-GDAL-2025-001',
    'Finance Team',
    'LEVEL_1_BILLING',
    'APPROVED',
    'Invoice approved and published. Payment received.',
    'Billing Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-INV-GDAL-001');

-- Insert pending approval for INV-GDAL-2025-002 (draft invoice)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-INV-GDAL-002',
    'INVOICE',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002'),
    'INV-GDAL-2025-002',
    'Finance Team',
    'LEVEL_1_BILLING',
    'PENDING',
    'Draft invoice pending review. Order payment confirmation required.',
    NULL,
    NULL,
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-INV-GDAL-002');

-- Insert approval for product pricing changes (new products)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-PROD-NEW-001',
    'PRODUCT',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    'PROD-HYB-RICE-001',
    'Product Manager',
    'LEVEL_1_CATALOG',
    'APPROVED',
    'New product approved for marketplace. Agricultural quality verified.',
    'Catalog Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 25 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 25 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 25 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-PROD-NEW-001');

-- Insert approval for bulk pricing request (rejected)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-QUOT-NFT-004',
    'QUOTATION',
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002'),
    'QUOT-NFT-2025-002',
    'Sales Executive',
    'LEVEL_2_MANAGEMENT',
    'REJECTED',
    'Pricing request rejected. Requested discount below minimum margin requirements.',
    'Management',
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-QUOT-NFT-004');

-- Insert approval for vendor onboarding (Agro Supply Hub - historically approved)
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-VEN-ASH-001',
    'VENDOR',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    'VEN-ASH',
    'Vendor Management Team',
    'LEVEL_1_COMPLIANCE',
    'APPROVED',
    'Vendor onboarding approved. Compliance verification completed.',
    'Compliance Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 60 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 60 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 60 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-VEN-ASH-001');

-- Insert second level approval for vendor onboarding
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-VEN-ASH-002',
    'VENDOR',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    'VEN-ASH',
    'Compliance Manager',
    'LEVEL_2_MANAGEMENT',
    'APPROVED',
    'Vendor approved for marketplace. Contract terms finalized.',
    'Management',
    DATE_SUB(CURRENT_DATE(), INTERVAL 58 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 58 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 58 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-VEN-ASH-002');

-- Insert approval for shipment method change
INSERT INTO approvals (approval_code, entity_type, entity_id, entity_code, requested_by, approval_level, approval_status, remarks, action_by, action_at, created_at, updated_at)
SELECT
    'APPR-SHP-GDAL-001',
    'SHIPMENT',
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    'SHP-GDAL-2025-003',
    'Logistics Coordinator',
    'LEVEL_1_LOGISTICS',
    'APPROVED',
    'Emergency courier change approved. Original transport unavailable.',
    'Logistics Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY)
WHERE NOT EXISTS (SELECT 1 FROM approvals WHERE approval_code = 'APPR-SHP-GDAL-001');
