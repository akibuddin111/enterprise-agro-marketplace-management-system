-- Seed vendor data for demo purposes
-- This script creates sample vendors that can be used for product creation

-- First ensure we have a company for the vendor
INSERT INTO companies (id, company_code, company_name, company_type, email, phone, country, division, district, city, status, created_at, updated_at)
SELECT 1, 'COMP-DELTA', 'Delta Agro Inputs Ltd', 'VENDOR', 'info@delta-agro.local', '+880171234567', 'Bangladesh', 'Dhaka', 'Dhaka', 'Dhaka', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM companies WHERE id = 1);

-- Create vendor linked to the company
INSERT INTO vendors (id, vendor_code, company_id, vendor_name, contact_person_name, contact_person_phone, contact_person_email, approval_status, status, created_at, updated_at)
SELECT 1, 'VENDOR-001', 1, 'Delta Agro Inputs', 'Rafiqul Islam', '+880171234567', 'rafiqul@delta-input.local', 'APPROVED', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM vendors WHERE id = 1);

-- Create additional vendors for testing
INSERT INTO companies (id, company_code, company_name, company_type, email, phone, country, division, district, city, status, created_at, updated_at)
SELECT 2, 'COMP-PRAN', 'PRAN Agro Limited', 'VENDOR', 'info@pran-agro.local', '+880171234568', 'Bangladesh', 'Dhaka', 'Dhaka', 'Dhaka', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM companies WHERE id = 2);

INSERT INTO vendors (id, vendor_code, company_id, vendor_name, contact_person_name, contact_person_phone, contact_person_email, approval_status, status, created_at, updated_at)
SELECT 2, 'VENDOR-002', 2, 'PRAN Agro Limited', 'Karim Rahman', '+880171234568', 'karim@pran-agro.local', 'APPROVED', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM vendors WHERE id = 2);

INSERT INTO companies (id, company_code, company_name, company_type, email, phone, country, division, district, city, status, created_at, updated_at)
SELECT 3, 'COMP-ACI', 'ACI Limited', 'VENDOR', 'info@aci-agro.local', '+880171234569', 'Bangladesh', 'Dhaka', 'Dhaka', 'Dhaka', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM companies WHERE id = 3);

INSERT INTO vendors (id, vendor_code, company_id, vendor_name, contact_person_name, contact_person_phone, contact_person_email, approval_status, status, created_at, updated_at)
SELECT 3, 'VENDOR-003', 3, 'ACI Limited', 'Jamal Ahmed', '+880171234569', 'jamal@aci-agro.local', 'APPROVED', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM vendors WHERE id = 3);
