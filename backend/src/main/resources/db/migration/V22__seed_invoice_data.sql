-- Seed invoice data for agricultural marketplace orders
-- This migration creates invoices for the orders

-- Insert invoice for ORD-GDAL-2025-001 (paid order)
INSERT INTO invoices (invoice_code, order_id, company_id, lifecycle_status, financial_status, invoice_date, due_date, subtotal, tax_total, discount_total, grand_total, paid_total, due_total, created_at, updated_at)
SELECT
    'INV-GDAL-2025-001',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'PUBLISHED',
    'PAID',
    CURRENT_DATE(),
    DATE_ADD(CURRENT_DATE(), INTERVAL 30 DAY),
    71725.00, 0.00, 6725.00, 71725.00, 71725.00, 0.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001');

-- Insert invoice items for INV-GDAL-2025-001
INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'),
    100, 545.00, 0.00, 5000.00, 54500.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'));

INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    50, 345.00, 0.00, 1725.00, 17225.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'));

-- Insert invoice for ORD-NFT-2025-001 (partially paid order)
INSERT INTO invoices (invoice_code, order_id, company_id, lifecycle_status, financial_status, invoice_date, due_date, subtotal, tax_total, discount_total, grand_total, paid_total, due_total, created_at, updated_at)
SELECT
    'INV-NFT-2025-001',
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    'PUBLISHED',
    'PARTIALLY_PAID',
    DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY),
    DATE_ADD(DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY), INTERVAL 30 DAY),
    185675.00, 0.00, 18567.50, 185675.00, 100000.00, 85675.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoices WHERE invoice_code = 'INV-NFT-2025-001');

-- Insert invoice items for INV-NFT-2025-001
INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    200, 635.00, 0.00, 12700.00, 127000.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'));

INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'),
    80, 535.00, 0.00, 4280.00, 42800.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'));

INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'),
    25, 635.00, 0.00, 1587.50, 15875.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'));

-- Insert invoice for ORD-GDAL-2025-003 (shipped order - fully paid)
INSERT INTO invoices (invoice_code, order_id, company_id, lifecycle_status, financial_status, invoice_date, due_date, subtotal, tax_total, discount_total, grand_total, paid_total, due_total, created_at, updated_at)
SELECT
    'INV-GDAL-2025-003',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'PUBLISHED',
    'PAID',
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    DATE_ADD(DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY), INTERVAL 30 DAY),
    81875.00, 0.00, 8187.50, 81875.00, 81875.00, 0.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003');

-- Insert invoice items for INV-GDAL-2025-003
INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'),
    100, 435.00, 0.00, 4350.00, 43500.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'));

INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'),
    75, 335.00, 0.00, 2512.50, 25125.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'));

INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'),
    50, 265.00, 0.00, 1325.00, 13250.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'));

-- Insert invoice for ORD-GDAL-2025-002 (unpaid order - draft)
INSERT INTO invoices (invoice_code, order_id, company_id, lifecycle_status, financial_status, invoice_date, due_date, subtotal, tax_total, discount_total, grand_total, paid_total, due_total, created_at, updated_at)
SELECT
    'INV-GDAL-2025-002',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'DRAFT',
    'UNPAID',
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY),
    DATE_ADD(DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY), INTERVAL 30 DAY),
    48550.00, 0.00, 4855.00, 48550.00, 0.00, 48550.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002');

-- Insert invoice items for INV-GDAL-2025-002
INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    40, 835.00, 0.00, 3340.00, 33400.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'));

INSERT INTO invoice_items (invoice_id, product_id, variant_id, quantity, unit_price, tax_amount, discount_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'),
    30, 505.00, 0.00, 1515.00, 15150.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM invoice_items WHERE invoice_id = (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'));
