-- Insert 10 agricultural products for KrishiSheba marketplace
-- These products span Seeds, Fertilizers, and Crop Protection categories

-- Product 1: Hybrid Rice Seeds
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-HYB-RICE-001',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-SEEDS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-HYBRID-SEEDS'),
    (SELECT id FROM brands WHERE brand_code = 'BR-KS-SELECT'),
    (SELECT id FROM units WHERE unit_code = 'KG'),
    'Hybrid Rice Seeds BRRI Dhan 92',
    'hybrid-rice-seeds-brri-dhan-92',
    'High-yield hybrid rice seeds for Boro season',
    'BRRI Dhan 92 is a high-yielding hybrid rice variety suitable for Boro season. Produces 6.5-7.5 tons per hectare with proper care. Resistant to major diseases and pests.',
    'SKU-RICE-BRRI92',
    '8801601001001',
    'Bangladesh',
    5.00,
    500.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-HYB-RICE-001');

-- Product 2: Hybrid Maize Seeds
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-HYB-MAIZE-002',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-SEEDS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-HYBRID-SEEDS'),
    (SELECT id FROM brands WHERE brand_code = 'BR-AGROPRO'),
    (SELECT id FROM units WHERE unit_code = 'KG'),
    'Hybrid Maize Seeds Pacific 98',
    'hybrid-maize-seeds-pacific-98',
    'High-yield hybrid maize seeds for year-round cultivation',
    'Pacific 98 hybrid maize seeds produce 8-10 tons per hectare. Suitable for both Rabi and Kharif seasons. Excellent disease resistance and uniform cob development.',
    'SKU-MAIZE-PAC98',
    '8801601001002',
    'Bangladesh',
    5.00,
    200.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-HYB-MAIZE-002');

-- Product 3: Hybrid Tomato Seeds
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-HYB-TOMATO-003',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-SEEDS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-HYBRID-SEEDS'),
    (SELECT id FROM brands WHERE brand_code = 'BR-KS-SELECT'),
    (SELECT id FROM units WHERE unit_code = 'PCS'),
    'Hybrid Tomato Seeds Roma NT',
    'hybrid-tomato-seeds-roma-nt',
    'High-yield hybrid tomato seeds with disease resistance',
    'Roma NT hybrid tomato produces firm, oval-shaped fruits ideal for processing and fresh market. Resistant to Tomato Leaf Curl Virus and bacterial wilt. Yields 15-20 tons per acre.',
    'SKU-TOMATO-ROMA',
    '8801601001003',
    'India',
    0.100,
    50.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-HYB-TOMATO-003');

-- Product 4: Organic Compost Fertilizer
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-ORG-COMPOST-004',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-FERTILIZERS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-ORGANIC-FERTILIZER'),
    (SELECT id FROM brands WHERE brand_code = 'BR-KS-SELECT'),
    (SELECT id FROM units WHERE unit_code = 'KG'),
    'Organic Compost Fertilizer 5kg',
    'organic-compost-fertilizer-5kg',
    'Premium organic compost for soil health improvement',
    '100% organic compost made from decomposed farm waste and cow dung. Rich in micronutrients and beneficial microorganisms. Improves soil structure, water retention, and nutrient availability. Suitable for all crops.',
    'SKU-COMPOST-5KG',
    '8801601001004',
    'Bangladesh',
    5.00,
    1000.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-ORG-COMPOST-004');

-- Product 5: Vermicompost Organic Fertilizer
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-ORG-VERMI-005',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-FERTILIZERS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-ORGANIC-FERTILIZER'),
    (SELECT id FROM brands WHERE brand_code = 'BR-AGROPRO'),
    (SELECT id FROM units WHERE unit_code = 'KG'),
    'Vermicompost Organic Fertilizer',
    'vermicompost-organic-fertilizer',
    'Premium earthworm compost for nutrient-rich organic farming',
    'Premium vermicompost produced using Eisenia fetida earthworms. Contains 5-7 times more nitrogen, phosphorus, and potassium than ordinary compost. Enhances seed germination and plant growth. 100% organic and chemical-free.',
    'SKU-VERMI-1KG',
    '8801601001005',
    'Bangladesh',
    1.00,
    500.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-ORG-VERMI-005');

-- Product 6: Urea Fertilizer
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-CHEM-UREA-006',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-FERTILIZERS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-ORGANIC-FERTILIZER'),
    (SELECT id FROM brands WHERE brand_code = 'BR-AGROPRO'),
    (SELECT id FROM units WHERE unit_code = 'KG'),
    'Urea Fertilizer 46% Nitrogen',
    'urea-fertilizer-46-nitrogen',
    'High-nitrogen urea fertilizer for rapid vegetative growth',
    'Prilled urea fertilizer with 46% nitrogen content. Essential for rapid vegetative growth and chlorophyll production. Suitable for all crops during active growth stage. Apply with proper irrigation for best results.',
    'SKU-UREA-46',
    '8801601001006',
    'Bangladesh',
    50.00,
    5000.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-CHEM-UREA-006');

-- Product 7: Bio Pesticide Neem Oil
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-BIO-NEEM-007',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-CROP-PROTECTION'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-BIO-PESTICIDE'),
    (SELECT id FROM brands WHERE brand_code = 'BR-KS-SELECT'),
    (SELECT id FROM units WHERE unit_code = 'LTR'),
    'Neem Oil Bio Pesticide',
    'neem-oil-bio-pesticide',
    'Natural neem oil biopesticide for organic pest control',
    'Cold-pressed neem oil with 1500 ppm azadirachtin content. Effective against sucking pests, chewing pests, and fungal diseases. 100% organic, safe for beneficial insects, and leaves no residue. Ideal for organic farming.',
    'SKU-NEEM-1LTR',
    '8801601001007',
    'Bangladesh',
    1.00,
    100.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-BIO-NEEM-007');

-- Product 8: Trichoderma Bio Fungicide
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-BIO-TRICO-008',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-CROP-PROTECTION'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-BIO-PESTICIDE'),
    (SELECT id FROM brands WHERE brand_code = 'BR-AGROPRO'),
    (SELECT id FROM units WHERE unit_code = 'KG'),
    'Trichoderma Bio Fungicide Powder',
    'trichoderma-bio-fungicide-powder',
    'Beneficial fungus for soil-borne disease management',
    'Trichoderma harzianum-based biofungicide with 2×10^6 CFU/g. Controls soil-borne fungal diseases like root rot, wilt, and damping-off. Promotes plant growth and improves soil health. 100% organic and eco-friendly.',
    'SKU-TRICO-1KG',
    '8801601001008',
    'Bangladesh',
    0.500,
    100.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-BIO-TRICO-008');

-- Product 9: BT Bio Insecticide
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-BIO-BT-009',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-CROP-PROTECTION'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-BIO-PESTICIDE'),
    (SELECT id FROM brands WHERE brand_code = 'BR-KS-SELECT'),
    (SELECT id FROM units WHERE unit_code = 'LTR'),
    'BT Bio Insecticide Liquid',
    'bt-bio-insecticide-liquid',
    'Bacillus thuringiensis bioinsecticide for caterpillar control',
    'Bacillus thuringiensis var. kurstaki based bioinsecticide with 18,000 IU/mg. Highly effective against caterpillars, borers, and leaf-eating larvae. Safe for humans, animals, and beneficial insects. No residue or waiting period.',
    'SKU-BT-1LTR',
    '8801601001009',
    'Bangladesh',
    0.500,
    50.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-BIO-BT-009');

-- Product 10: Hybrid Vegetable Seeds Mix
INSERT INTO products (product_code, vendor_id, category_id, subcategory_id, brand_id, unit_id, name, slug, short_description, full_description, sku, barcode, country_of_origin, min_order_quantity, max_order_quantity, tax_rate, approval_status, workflow_status, publish_status, lifecycle_status, status, created_at, updated_at)
SELECT
    'PROD-HYB-VEGMIX-010',
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM categories WHERE category_code = 'CAT-SEEDS'),
    (SELECT id FROM subcategories WHERE subcategory_code = 'SUB-HYBRID-SEEDS'),
    (SELECT id FROM brands WHERE brand_code = 'BR-KS-SELECT'),
    (SELECT id FROM units WHERE unit_code = 'PCS'),
    'Hybrid Vegetable Seeds Collection',
    'hybrid-vegetable-seeds-collection',
    'Complete hybrid vegetable seed kit for home gardeners',
    'Complete collection of 10 popular hybrid vegetable seeds including tomato, chili, eggplant, bottle gourd, pumpkin, okra, cucumber, bean, cauliflower, and cabbage. Each packet contains enough seeds for a 100 sq ft garden. Detailed growing guide included.',
    'SKU-VEGMIX-KIT',
    '8801601001010',
    'Bangladesh',
    1.00,
    100.00,
    0.00,
    'APPROVED',
    'APPROVED',
    'PUBLISHED',
    'ACTIVE',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM products WHERE product_code = 'PROD-HYB-VEGMIX-010');

-- Insert product variants for the products (at least one variant per product)
-- Variant for Product 1 (Rice) - 1kg and 5kg packs
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-HYB-RICE-001-1KG',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    'Hybrid Rice Seeds 1kg',
    'SKU-RICE-BRRI92-1KG',
    '880160100100101',
    120.00,
    150.00,
    90.00,
    1.00,
    '1 kg',
    1.00,
    500.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-1KG');

INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-HYB-RICE-001-5KG',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-RICE-001'),
    'Hybrid Rice Seeds 5kg',
    'SKU-RICE-BRRI92-5KG',
    '880160100100105',
    550.00,
    700.00,
    420.00,
    5.00,
    '5 kg',
    1.00,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG');

-- Variant for Product 2 (Maize) - 1kg and 5kg packs
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-HYB-MAIZE-002-1KG',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    'Hybrid Maize Seeds 1kg',
    'SKU-MAIZE-PAC98-1KG',
    '880160100200101',
    350.00,
    450.00,
    280.00,
    1.00,
    '1 kg',
    1.00,
    200.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG');

INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-HYB-MAIZE-002-5KG',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-MAIZE-002'),
    'Hybrid Maize Seeds 5kg',
    'SKU-MAIZE-PAC98-5KG',
    '880160100200105',
    1600.00,
    2000.00,
    1300.00,
    5.00,
    '5 kg',
    1.00,
    40.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-5KG');

-- Variant for Product 3 (Tomato) - seed packet
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-HYB-TOMATO-003-50G',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-TOMATO-003'),
    'Hybrid Tomato Seeds 50g',
    'SKU-TOMATO-ROMA-50G',
    '880160100300150',
    250.00,
    320.00,
    180.00,
    0.050,
    '50g',
    0.100,
    1000.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-HYB-TOMATO-003-50G');

-- Variant for Product 4 (Compost) - 5kg
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-ORG-COMPOST-004-5KG',
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-COMPOST-004'),
    'Organic Compost 5kg',
    'SKU-COMPOST-5KG',
    '880160100400105',
    80.00,
    100.00,
    60.00,
    5.00,
    '5 kg',
    5.00,
    200.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG');

-- Variant for Product 5 (Vermicompost) - 1kg and 5kg
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-ORG-VERMI-005-1KG',
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    'Vermicompost 1kg',
    'SKU-VERMI-1KG',
    '880160100500101',
    120.00,
    150.00,
    85.00,
    1.00,
    '1 kg',
    1.00,
    500.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-1KG');

INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-ORG-VERMI-005-5KG',
    (SELECT id FROM products WHERE product_code = 'PROD-ORG-VERMI-005'),
    'Vermicompost 5kg',
    'SKU-VERMI-5KG',
    '880160100500105',
    550.00,
    700.00,
    400.00,
    5.00,
    '5 kg',
    1.00,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG');

-- Variant for Product 6 (Urea) - 50kg bag
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-CHEM-UREA-006-50KG',
    (SELECT id FROM products WHERE product_code = 'PROD-CHEM-UREA-006'),
    'Urea Fertilizer 50kg',
    'SKU-UREA-46-50KG',
    '880160100600150',
    650.00,
    800.00,
    550.00,
    50.00,
    '50 kg',
    50.00,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG');

-- Variant for Product 7 (Neem Oil) - 500ml and 1L
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-BIO-NEEM-007-500ML',
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    'Neem Oil 500ml',
    'SKU-NEEM-500ML',
    '880160100700150',
    450.00,
    550.00,
    350.00,
    0.500,
    '500ml',
    1.00,
    200.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML');

INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-BIO-NEEM-007-1LTR',
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-NEEM-007'),
    'Neem Oil 1 Liter',
    'SKU-NEEM-1LTR',
    '88016010070011',
    850.00,
    1000.00,
    650.00,
    1.00,
    '1 L',
    1.00,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR');

-- Variant for Product 8 (Trichoderma) - 500g and 1kg
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-BIO-TRICO-008-500G',
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    'Trichoderma 500g',
    'SKU-TRICO-500G',
    '880160100800150',
    350.00,
    450.00,
    250.00,
    0.500,
    '500g',
    0.500,
    200.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G');

INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-BIO-TRICO-008-1KG',
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-TRICO-008'),
    'Trichoderma 1kg',
    'SKU-TRICO-1KG',
    '88016010080011',
    650.00,
    800.00,
    480.00,
    1.00,
    '1 kg',
    0.500,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG');

-- Variant for Product 9 (BT) - 500ml and 1L
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-BIO-BT-009-500ML',
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    'BT Bio Insecticide 500ml',
    'SKU-BT-500ML',
    '880160100900150',
    280.00,
    350.00,
    200.00,
    0.500,
    '500ml',
    0.500,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML');

INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-BIO-BT-009-1LTR',
    (SELECT id FROM products WHERE product_code = 'PROD-BIO-BT-009'),
    'BT Bio Insecticide 1 Liter',
    'SKU-BT-1LTR',
    '88016010090011',
    520.00,
    650.00,
    380.00,
    1.00,
    '1 L',
    0.500,
    50.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR');

-- Variant for Product 10 (Vegetable Mix Kit)
INSERT INTO product_variants (variant_code, product_id, variant_name, sku, barcode, unit_price, compare_price, cost_price, weight, pack_size, min_order_quantity, stock_quantity, approval_status, status, created_at, updated_at)
SELECT
    'VAR-HYB-VEGMIX-010-KIT',
    (SELECT id FROM products WHERE product_code = 'PROD-HYB-VEGMIX-010'),
    'Vegetable Seeds Collection Kit',
    'SKU-VEGMIX-KIT',
    '88016010100101',
    1200.00,
    1500.00,
    850.00,
    0.500,
    'Kit',
    1.00,
    100.00,
    'APPROVED',
    'ACTIVE',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT');
