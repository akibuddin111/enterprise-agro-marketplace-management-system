-- Seed shipment data for agricultural marketplace orders
-- This migration creates shipments and tracking information

-- Insert shipment for ORD-GDAL-2025-003 (shipped order - in transit)
INSERT INTO shipments (shipment_code, order_id, vendor_id, warehouse_id, company_id, shipping_address_label, shipment_status, courier_name, tracking_number, dispatch_date, estimated_delivery_date, delivered_date, notes, created_at, updated_at)
SELECT
    'SHP-GDAL-2025-003',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'Green Delta Agro Ltd Main Warehouse',
    'IN_TRANSIT',
    'Pathao Courier',
    'PTH-2025-GDAL-78432',
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    DATE_ADD(CURRENT_DATE(), INTERVAL 2 DAY),
    NULL,
    'Delivery via courier service. Agricultural products handled with care.',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003');

-- Insert shipment items for SHP-GDAL-2025-003
INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'),
    'Neem Oil 500ml',
    100
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-500ML'));

INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'),
    'Trichoderma 500g',
    75
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-500G'));

INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-003') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'),
    'BT Bio Insecticide 500ml',
    50
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-500ML'));

-- Insert shipment status history for SHP-GDAL-2025-003
INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    NULL, 'PENDING', 'Order received and being processed', 'System', DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY)
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND new_status = 'PENDING');

INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    'PENDING', 'PROCESSING', 'Items picked from warehouse', 'Warehouse Admin', DATE_SUB(CURRENT_DATE(), INTERVAL 9 DAY)
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND new_status = 'PROCESSING');

INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    'PROCESSING', 'SHIPPED', 'Package handed over to courier', 'Logistics Manager', DATE_SUB(CURRENT_DATE(), INTERVAL 9 DAY)
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND new_status = 'SHIPPED');

INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003'),
    'SHIPPED', 'IN_TRANSIT', 'Package in transit to delivery location', 'Courier System', DATE_SUB(CURRENT_DATE(), INTERVAL 8 DAY)
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-003') AND new_status = 'IN_TRANSIT');

-- Insert shipment for ORD-GDAL-2025-001 (approved order - processing)
INSERT INTO shipments (shipment_code, order_id, vendor_id, warehouse_id, company_id, shipping_address_label, shipment_status, courier_name, tracking_number, dispatch_date, estimated_delivery_date, delivered_date, notes, created_at, updated_at)
SELECT
    'SHP-GDAL-2025-001',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'Green Delta Agro Ltd Distribution Center',
    'PROCESSING',
    NULL,
    NULL,
    NULL,
    DATE_ADD(CURRENT_DATE(), INTERVAL 3 DAY),
    NULL,
    'Order confirmed. Awaiting warehouse pickup.',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001');

-- Insert shipment items for SHP-GDAL-2025-001
INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'),
    'Hybrid Rice Seeds 5kg',
    100
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-RICE-001-5KG'));

INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'),
    'Hybrid Maize Seeds 1kg',
    50
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-HYB-MAIZE-002-1KG'));

-- Insert shipment status history for SHP-GDAL-2025-001
INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001'),
    NULL, 'PENDING', 'Payment received, order processing started', 'System', NOW()
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001') AND new_status = 'PENDING');

INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001'),
    'PENDING', 'PROCESSING', 'Warehouse processing order', 'Warehouse Admin', NOW()
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-001') AND new_status = 'PROCESSING');

-- Insert shipment for ORD-NFT-2025-001 (pending order - not shipped yet)
INSERT INTO shipments (shipment_code, order_id, vendor_id, warehouse_id, company_id, shipping_address_label, shipment_status, courier_name, tracking_number, dispatch_date, estimated_delivery_date, delivered_date, notes, created_at, updated_at)
SELECT
    'SHP-NFT-2025-001',
    (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-CTG-01'),
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    'North Field Traders Regional Office',
    'PENDING',
    NULL,
    NULL,
    NULL,
    NULL,
    NULL,
    'Awaiting full payment confirmation before shipping.',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001');

-- Insert shipment items for SHP-NFT-2025-001
INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'),
    'Urea Fertilizer 50kg',
    200
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-CHEM-UREA-006-50KG'));

INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'),
    'Vermicompost 5kg',
    80
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-ORG-VERMI-005-5KG'));

INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-NFT-2025-001') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'),
    'Trichoderma 1kg',
    25
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-TRICO-008-1KG'));

-- Insert shipment status history for SHP-NFT-2025-001
INSERT INTO shipment_status_history (shipment_id, old_status, new_status, remarks, changed_by, changed_at)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001'),
    NULL, 'PENDING', 'Order placed, awaiting payment confirmation', 'System', DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY)
WHERE NOT EXISTS (SELECT 1 FROM shipment_status_history WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-NFT-2025-001') AND new_status = 'PENDING');

-- Insert shipment for ORD-GDAL-2025-002 (unpaid order - shipment not created yet, placeholder)
INSERT INTO shipments (shipment_code, order_id, vendor_id, warehouse_id, company_id, shipping_address_label, shipment_status, courier_name, tracking_number, dispatch_date, estimated_delivery_date, delivered_date, notes, created_at, updated_at)
SELECT
    'SHP-GDAL-2025-002',
    (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM warehouses WHERE warehouse_code = 'WH-DHK-01'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    'Green Delta Agro Ltd Main Warehouse',
    'DRAFT',
    NULL,
    NULL,
    NULL,
    NULL,
    NULL,
    'Draft shipment created. Awaiting invoice approval.',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-002');

-- Insert shipment items for SHP-GDAL-2025-002
INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-002'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'),
    'Neem Oil 1 Liter',
    40
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-002') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-NEEM-007-1LTR'));

INSERT INTO shipment_items (shipment_id, order_item_id, product_variant_id, product_variant_name, quantity)
SELECT
    (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-002'),
    (SELECT id FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_code = 'ORD-GDAL-2025-002') AND variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR')),
    (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'),
    'BT Bio Insecticide 1 Liter',
    30
WHERE NOT EXISTS (SELECT 1 FROM shipment_items WHERE shipment_id = (SELECT id FROM shipments WHERE shipment_code = 'SHP-GDAL-2025-002') AND product_variant_id = (SELECT id FROM product_variants WHERE variant_code = 'VAR-BIO-BT-009-1LTR'));
