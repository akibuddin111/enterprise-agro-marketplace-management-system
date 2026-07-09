insert into catalog_records (record_type, data_json, created_at, updated_at) values
('category', '{"name":"Seeds","code":"CAT-SEEDS","description":"Seed and planting material","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('category', '{"name":"Fertilizers","code":"CAT-FERTILIZERS","description":"Crop nutrition and soil inputs","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('category', '{"name":"Crop Protection","code":"CAT-CROP-PROTECTION","description":"Pest and disease management inputs","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('subcategory', '{"name":"Hybrid Seeds","code":"SUB-HYBRID-SEEDS","categoryName":"Seeds","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('subcategory', '{"name":"Organic Fertilizer","code":"SUB-ORGANIC-FERTILIZER","categoryName":"Fertilizers","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('subcategory', '{"name":"Bio Pesticide","code":"SUB-BIO-PESTICIDE","categoryName":"Crop Protection","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('brand', '{"name":"KrishiSheba Select","code":"BR-KS-SELECT","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('brand', '{"name":"AgroPro","code":"BR-AGROPRO","status":"ACTIVE","approvalStatus":"APPROVED"}', current_timestamp, current_timestamp),
('unit', '{"name":"Kilogram","code":"KG","symbol":"kg","status":"ACTIVE"}', current_timestamp, current_timestamp),
('unit', '{"name":"Liter","code":"LTR","symbol":"L","status":"ACTIVE"}', current_timestamp, current_timestamp),
('unit', '{"name":"Piece","code":"PCS","symbol":"pcs","status":"ACTIVE"}', current_timestamp, current_timestamp),
('productAttribute', '{"name":"Pack Size","code":"ATTR-PACK-SIZE","status":"ACTIVE"}', current_timestamp, current_timestamp),
('productAttribute', '{"name":"Crop Type","code":"ATTR-CROP-TYPE","status":"ACTIVE"}', current_timestamp, current_timestamp),
('productAttributeValue', '{"attributeName":"Pack Size","value":"1 kg","status":"ACTIVE"}', current_timestamp, current_timestamp),
('productAttributeValue', '{"attributeName":"Pack Size","value":"5 kg","status":"ACTIVE"}', current_timestamp, current_timestamp);

insert into company_records (record_type, data_json, created_at, updated_at) values
('company', '{"name":"Green Delta Agro Ltd","code":"COMP-GDAL","companyType":"BUYER","status":"ACTIVE","contactPerson":"Admin Buyer","phone":"+8801700000001","email":"buyer@example.com"}', current_timestamp, current_timestamp),
('company', '{"name":"North Field Traders","code":"COMP-NFT","companyType":"BUYER","status":"ACTIVE","contactPerson":"Procurement Manager","phone":"+8801700000002","email":"procurement@example.com"}', current_timestamp, current_timestamp);

insert into vendor_records (record_type, data_json, created_at, updated_at) values
('vendor', '{"name":"Agro Supply Hub","code":"VEN-ASH","companyName":"Agro Supply Hub","onboardingStatus":"APPROVED","approvalStatus":"APPROVED","lifecycleStatus":"ACTIVE","contactPerson":"Vendor Admin","phone":"+8801700000010","email":"vendor@example.com"}', current_timestamp, current_timestamp);

insert into inventory_records (record_type, data_json, created_at, updated_at) values
('warehouse', '{"name":"Dhaka Central Warehouse","code":"WH-DHK-01","location":"Dhaka","status":"ACTIVE","lifecycleStatus":"ACTIVE"}', current_timestamp, current_timestamp),
('warehouse', '{"name":"Chattogram Regional Warehouse","code":"WH-CTG-01","location":"Chattogram","status":"ACTIVE","lifecycleStatus":"ACTIVE"}', current_timestamp, current_timestamp);

insert into payment_records (record_type, data_json, created_at, updated_at) values
('paymentMethod', '{"name":"Bank Transfer","code":"BANK_TRANSFER","status":"ACTIVE"}', current_timestamp, current_timestamp),
('paymentMethod', '{"name":"Mobile Financial Service","code":"MFS","status":"ACTIVE"}', current_timestamp, current_timestamp);
