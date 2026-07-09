-- Seed quotation data for bulk agricultural buyers
-- This migration creates price quotations for bulk orders from buyer companies

-- Insert quotation for Green Delta Agro Ltd (bulk rice seeds order)
INSERT INTO quotations (quotation_code, company_id, workflow_status, lifecycle_status, valid_until, created_at, updated_at)
SELECT
    'QUOT-GDAL-2025-001',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'APPROVED',
    'OPEN',
    DATE_ADD(CURRENT_DATE(), INTERVAL 30 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001');

-- Insert quotation items for Green Delta Agro Ltd
INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'),
    100, 545.00, 100,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    50, 345.00, 50,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'));

-- Insert quotation for North Field Traders (bulk fertilizer order)
INSERT INTO quotations (quotation_code, company_id, workflow_status, lifecycle_status, valid_until, created_at, updated_at)
SELECT
    'QUOT-NFT-2025-001',
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    'APPROVED',
    'OPEN',
    DATE_ADD(CURRENT_DATE(), INTERVAL 45 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001');

-- Insert quotation items for North Field Traders
INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    200, 635.00, 200,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'),
    80, 535.00, 80,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'),
    25, 635.00, 25,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'));

-- Insert quotation for Green Delta Agro Ltd (bio pesticide bulk order)
INSERT INTO quotations (quotation_code, company_id, workflow_status, lifecycle_status, valid_until, created_at, updated_at)
SELECT
    'QUOT-GDAL-2025-002',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'APPROVED',
    'OPEN',
    DATE_ADD(CURRENT_DATE(), INTERVAL 60 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-002');

-- Insert quotation items for bio pesticide order
INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    40, 835.00, 40,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'),
    30, 505.00, 30,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'));

-- Insert a pending quotation for North Field Traders
INSERT INTO quotations (quotation_code, company_id, workflow_status, lifecycle_status, valid_until, created_at, updated_at)
SELECT
    'QUOT-NFT-2025-002',
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    'PENDING',
    'OPEN',
    DATE_ADD(CURRENT_DATE(), INTERVAL 15 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002');

-- Insert quotation items for pending quotation
INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT'),
    15, 1150.00, NULL,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-VEGMIX-010-KIT'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'),
    60, 75.00, NULL,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-NFT-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-COMPOST-004-5KG'));

-- Insert quotation for comprehensive crop protection package
INSERT INTO quotations (quotation_code, company_id, workflow_status, lifecycle_status, valid_until, created_at, updated_at)
SELECT
    'QUOT-GDAL-2025-003',
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'APPROVED',
    'OPEN',
    DATE_ADD(CURRENT_DATE(), INTERVAL 90 DAY),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003');

-- Insert quotation items for crop protection package
INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'),
    100, 435.00, 100,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'),
    75, 335.00, 75,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'));

INSERT INTO quotation_items (quotation_id, variant_id, requested_quantity, quoted_price, approved_quantity, created_at, updated_at)
SELECT
    (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003'),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'),
    50, 265.00, 50,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM quotation_items WHERE quotation_id = (SELECT id FROM quotations WHERE quotation_code = 'QUOT-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'));
