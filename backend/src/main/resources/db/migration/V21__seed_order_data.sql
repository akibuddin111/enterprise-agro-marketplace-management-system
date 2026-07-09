-- Seed order data for agricultural marketplace customers
-- This migration creates customer orders with different statuses

-- Insert order for Green Delta Agro Ltd (linked to quotation)
INSERT INTO orders (order_code, company_id, quotation_id, approval_status, lifecycle_status, financial_status, shipment_status, order_date, created_at, updated_at)
SELECT
    'ORD-GDAL-2025-001',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001'),
    'APPROVED',
    'CONFIRMED',
    'PAID',
    'PROCESSING',
    CURRENT_DATE(),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM orders WHERE order_code = 'ORD-GDAL-2025-001');

-- Insert order items for ORD-GDAL-2025-001
INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'),
    100, 545.00, 5000.00, 0.00, 54500.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    50, 345.00, 1725.00, 0.00, 17225.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'));

-- Insert order for North Field Traders (bulk fertilizer order)
INSERT INTO orders (order_code, company_id, quotation_id, approval_status, lifecycle_status, financial_status, shipment_status, order_date, created_at, updated_at)
SELECT
    'ORD-NFT-2025-001',
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001'),
    'APPROVED',
    'CONFIRMED',
    'PARTIALLY_PAID',
    'PENDING',
    DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM orders WHERE order_code = 'ORD-NFT-2025-001');

-- Insert order items for ORD-NFT-2025-001
INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    200, 635.00, 12700.00, 0.00, 127000.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'),
    80, 535.00, 4280.00, 0.00, 42800.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'),
    25, 635.00, 1587.50, 0.00, 15875.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'));

-- Insert order for Green Delta Agro Ltd (bio pesticide order - linked to quotation)
INSERT INTO orders (order_code, company_id, quotation_id, approval_status, lifecycle_status, financial_status, shipment_status, order_date, created_at, updated_at)
SELECT
    'ORD-GDAL-2025-002',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-002'),
    'APPROVED',
    'PROCESSING',
    'UNPAID',
    'PENDING',
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM orders WHERE order_code = 'ORD-GDAL-2025-002');

-- Insert order items for ORD-GDAL-2025-002
INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    40, 835.00, 3340.00, 0.00, 33400.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'),
    30, 505.00, 1515.00, 0.00, 15150.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'));

-- Insert order for Green Delta Agro Ltd (crop protection package - linked to quotation)
INSERT INTO orders (order_code, company_id, quotation_id, approval_status, lifecycle_status, financial_status, shipment_status, order_date, created_at, updated_at)
SELECT
    'ORD-GDAL-2025-003',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003'),
    'APPROVED',
    'SHIPPED',
    'PAID',
    'IN_TRANSIT',
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM orders WHERE order_code = 'ORD-GDAL-2025-003');

-- Insert order items for ORD-GDAL-2025-003
INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'),
    100, 435.00, 4350.00, 0.00, 43500.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'),
    75, 335.00, 2512.50, 0.00, 25125.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'),
    50, 265.00, 1325.00, 0.00, 13250.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'));

-- Insert order for North Field Traders (direct order, no quotation)
INSERT INTO orders (order_code, company_id, quotation_id, approval_status, lifecycle_status, financial_status, shipment_status, order_date, created_at, updated_at)
SELECT
    'ORD-NFT-2025-002',
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    NULL,
    'PENDING',
    'DRAFT',
    'UNPAID',
    'PENDING',
    CURRENT_DATE(),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM orders WHERE order_code = 'ORD-NFT-2025-002');

-- Insert order items for ORD-NFT-2025-002 (direct order)
INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-TOMATO-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'),
    20, 250.00, 250.00, 0.00, 5000.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'));

INSERT INTO order_items (order_id, product_id, variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-COMPOST-004'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'),
    30, 80.00, 120.00, 0.00, 2400.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'));
