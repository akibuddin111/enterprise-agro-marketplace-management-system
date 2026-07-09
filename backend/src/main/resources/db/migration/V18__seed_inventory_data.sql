-- Seed inventory data for the 10 new agricultural products
-- This migration creates inventory levels across both warehouses and initial stock transactions

-- Insert inventory levels for Product 1: Hybrid Rice Seeds (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    450, 50, 0, 100, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    85, 15, 0, 20, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 2: Hybrid Maize Seeds (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    180, 20, 0, 50, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-5KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    35, 5, 0, 10, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-5KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 3: Hybrid Tomato Seeds (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-TOMATO-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    950, 50, 0, 200, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 4: Organic Compost (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-COMPOST-004'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    180, 20, 0, 50, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 5: Vermicompost (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    480, 20, 0, 100, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    90, 10, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 6: Urea Fertilizer (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    90, 10, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 7: Neem Oil (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    180, 20, 0, 50, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    85, 15, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 8: Trichoderma (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    180, 20, 0, 50, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    90, 10, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 9: BT Bio Insecticide (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    90, 10, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    45, 5, 0, 15, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Insert inventory levels for Product 10: Vegetable Seeds Kit (Dhaka Warehouse)
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-VEGMIX-010'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    90, 10, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'));

-- Now add some inventory levels for Chattogram warehouse for selected products
-- Insert inventory levels for top-selling products in Chattogram Warehouse
INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    250, 0, 0, 100, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    120, 0, 0, 50, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    300, 0, 0, 100, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    50, 0, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'));

INSERT INTO inventory_levels (product_id, product_variant_id, warehouse_id, available_qty, reserved_qty, damaged_qty, reorder_level, lifecycle_status, status, created_at, updated_at)
SELECT
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    60, 0, 0, 25, 'IN_STOCK', 'ACTIVE', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_levels WHERE product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR') AND warehouse_id = (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'));

-- Insert inventory transactions to show stock movements
-- Initial stock receipts for Dhaka warehouse
INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-001',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RECEIPT',
    'PURCHASE_ORDER',
    'PO-2025-001',
    500, 0, 500,
    'Initial stock receipt from supplier',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-001');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-002',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RESERVATION',
    'SALES_ORDER',
    'SO-2025-045',
    -50, 500, 450,
    'Stock reserved for customer orders',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-002');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-003',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RECEIPT',
    'PURCHASE_ORDER',
    'PO-2025-002',
    200, 0, 200,
    'Initial stock receipt from supplier',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-003');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-004',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RESERVATION',
    'SALES_ORDER',
    'SO-2025-046',
    -20, 200, 180,
    'Stock reserved for customer orders',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-004');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-005',
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RECEIPT',
    'PURCHASE_ORDER',
    'PO-2025-003',
    500, 0, 500,
    'Stock receipt from organic compost producer',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-005');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-006',
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RESERVATION',
    'SALES_ORDER',
    'SO-2025-047',
    -20, 500, 480,
    'Stock reserved for customer orders',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-006');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-007',
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RECEIPT',
    'PURCHASE_ORDER',
    'PO-2025-004',
    100, 0, 100,
    'Bulk urea fertilizer stock receipt',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-007');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-008',
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RESERVATION',
    'SALES_ORDER',
    'SO-2025-048',
    -10, 100, 90,
    'Stock reserved for bulk buyer',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-008');

-- Initial stock receipts for Chattogram warehouse
INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-009',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    'RECEIPT',
    'STOCK_TRANSFER',
    'ST-2025-001',
    250, 0, 250,
    'Stock transfer from Dhaka warehouse',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-009');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-010',
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    'RECEIPT',
    'PURCHASE_ORDER',
    'PO-2025-005',
    300, 0, 300,
    'Direct delivery from vermicompost supplier',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-010');

-- Add some inventory adjustment transactions for damaged goods
INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-011',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-TOMATO-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RECEIPT',
    'PURCHASE_ORDER',
    'PO-2025-006',
    1000, 0, 1000,
    'Initial tomato seeds stock receipt',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-011');

INSERT INTO inventory_transactions (transaction_code, product_id, product_variant_id, warehouse_id, transaction_type, reference_type, reference_id, quantity_change, before_quantity, after_quantity, notes, created_at, updated_at)
SELECT
    'INV-TRANS-012',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-TOMATO-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    'RESERVATION',
    'SALES_ORDER',
    'SO-2025-049',
    -50, 1000, 950,
    'Stock reserved for customer orders',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM inventory_transactions WHERE transaction_code = 'INV-TRANS-012');
