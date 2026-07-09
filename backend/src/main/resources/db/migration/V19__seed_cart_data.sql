-- Seed cart data for agricultural marketplace customers
-- This migration creates shopping cart data for different buyer companies

-- Insert cart for Green Delta Agro Ltd (COMP-GDAL)
INSERT INTO carts (cart_code, company_id, user_id, user_name, status, created_at, updated_at)
SELECT
    'CART-GDAL-001',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    1,
    'Admin Buyer',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM carts WHERE cart_code = 'CART-GDAL-001');

-- Insert cart items for Green Delta Agro Ltd
INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'),
    10, 550.00, 55.00, 0.00, 5495.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'),
    5, 550.00, 27.50, 0.00, 2722.50,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    3, 850.00, 42.50, 0.00, 2550.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'));

-- Insert cart for North Field Traders (COMP-NFT)
INSERT INTO carts (cart_code, company_id, user_id, user_name, status, created_at, updated_at)
SELECT
    'CART-NFT-001',
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    2,
    'Procurement Manager',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM carts WHERE cart_code = 'CART-NFT-001');

-- Insert cart items for North Field Traders
INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-5KG'),
    8, 1600.00, 160.00, 0.00, 12720.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-5KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    20, 650.00, 130.00, 0.00, 12900.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'),
    4, 650.00, 32.50, 0.00, 2570.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-VEGMIX-010'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT'),
    2, 1200.00, 120.00, 0.00, 2280.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-NFT-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT'));

-- Insert cart for a new individual customer (using Green Delta company)
INSERT INTO carts (cart_code, company_id, user_id, user_name, status, created_at, updated_at)
SELECT
    'CART-GDAL-002',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    3,
    'Farmer Rahim',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM carts WHERE cart_code = 'CART-GDAL-002');

-- Insert cart items for individual farmer customer
INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-TOMATO-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'),
    3, 250.00, 12.50, 0.00, 735.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-002') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-COMPOST-004'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'),
    2, 80.00, 4.00, 0.00, 158.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-002') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-002'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'),
    1, 280.00, 0.00, 0.00, 280.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-002') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'));

-- Insert another cart for Green Delta Agro Ltd (bulk order preparation)
INSERT INTO carts (cart_code, company_id, user_id, user_name, status, created_at, updated_at)
SELECT
    'CART-GDAL-003',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    1,
    'Admin Buyer',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM carts WHERE cart_code = 'CART-GDAL-003');

-- Insert cart items for bulk order preparation
INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    15, 350.00, 52.50, 0.00, 5197.50,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-003') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'),
    20, 120.00, 24.00, 0.00, 2280.00,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-003') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG'));

INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, unit_price, discount_amount, tax_amount, line_total, created_at, updated_at)
SELECT
    (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-003'),
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'),
    5, 350.00, 17.50, 0.00, 1732.50,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE cart_code = 'CART-GDAL-003') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'));
