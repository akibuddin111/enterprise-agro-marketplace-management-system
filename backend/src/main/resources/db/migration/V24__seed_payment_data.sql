-- Seed payment data for agricultural marketplace transactions
-- This migration creates payment records and allocations linked to invoices

-- Insert payment for INV-GDAL-2025-001 (fully paid order - bank transfer)
INSERT INTO payments (payment_code, invoice_id, company_id, vendor_id, payment_method_id, amount, payment_date, reference_number, verification_status, status, notes, verified_by, verified_at, created_at, updated_at)
SELECT
    'PAY-GDAL-2025-001',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM payment_methods WHERE method_code = 'bank_transfer'),
    71725.00,
    CURRENT_DATE(),
    'TXN-2025-BT-GDAL-84732',
    'VERIFIED',
    'COMPLETED',
    'Full payment via bank transfer for rice and maize seeds order',
    'Finance Manager',
    NOW(),
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM payments WHERE payment_code = 'PAY-GDAL-2025-001');

-- Insert payment allocation for PAY-GDAL-2025-001
INSERT INTO payment_allocations (allocation_code, payment_id, invoice_id, company_id, allocated_amount, allocation_date, allocation_status, remarks, created_at, updated_at)
SELECT
    'ALLOC-PAY-GDAL-001-001',
    (SELECT id FROM payments WHERE payment_code = 'PAY-GDAL-2025-001'),
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    71725.00,
    CURRENT_DATE(),
    'COMPLETED',
    'Full payment allocated to invoice INV-GDAL-2025-001',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM payment_allocations WHERE allocation_code = 'ALLOC-PAY-GDAL-001-001');

-- Insert payment for INV-NFT-2025-001 (partially paid order - mobile banking)
INSERT INTO payments (payment_code, invoice_id, company_id, vendor_id, payment_method_id, amount, payment_date, reference_number, verification_status, status, notes, verified_by, verified_at, created_at, updated_at)
SELECT
    'PAY-NFT-2025-001',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM payment_methods WHERE method_code = 'mobile_banking'),
    100000.00,
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY),
    'BKASH-TXN-2025-NFT-99123',
    'VERIFIED',
    'COMPLETED',
    'Partial payment via bKash for fertilizer bulk order. Balance payment pending.',
    'Finance Team',
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY)
WHERE NOT EXISTS (SELECT 1 FROM payments WHERE payment_code = 'PAY-NFT-2025-001');

-- Insert payment allocation for PAY-NFT-2025-001
INSERT INTO payment_allocations (allocation_code, payment_id, invoice_id, company_id, allocated_amount, allocation_date, allocation_status, remarks, created_at, updated_at)
SELECT
    'ALLOC-PAY-NFT-001-001',
    (SELECT id FROM payments WHERE payment_code = 'PAY-NFT-2025-001'),
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    100000.00,
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY),
    'COMPLETED',
    'Partial payment allocation. Remaining ₹85,675 to be paid.',
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 3 DAY)
WHERE NOT EXISTS (SELECT 1 FROM payment_allocations WHERE allocation_code = 'ALLOC-PAY-NFT-001-001');

-- Insert pending payment for INV-NFT-2025-001 (remaining balance - cheque)
INSERT INTO payments (payment_code, invoice_id, company_id, vendor_id, payment_method_id, amount, payment_date, reference_number, verification_status, status, notes, verified_by, verified_at, created_at, updated_at)
SELECT
    'PAY-NFT-2025-002',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM payment_methods WHERE method_code = 'cheque'),
    85675.00,
    NULL,
    NULL,
    'PENDING',
    'UNPAID',
    'Remaining balance payment via cheque. Cheque to be collected.',
    NULL,
    NULL,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM payments WHERE payment_code = 'PAY-NFT-2025-002');

-- Insert payment allocation for PAY-NFT-2025-002
INSERT INTO payment_allocations (allocation_code, payment_id, invoice_id, company_id, allocated_amount, allocation_date, allocation_status, remarks, created_at, updated_at)
SELECT
    'ALLOC-PAY-NFT-002-001',
    (SELECT id FROM payments WHERE payment_code = 'PAY-NFT-2025-002'),
    (SELECT id FROM invoices WHERE invoice_code = 'INV-NFT-2025-001'),
    (SELECT id FROM companies WHERE company_code = 'COMP-NFT'),
    85675.00,
    NULL,
    'DRAFT',
    'Draft allocation for remaining balance. Await cheque clearance.',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM payment_allocations WHERE allocation_code = 'ALLOC-PAY-NFT-002-001');

-- Insert payment for INV-GDAL-2025-003 (fully paid order - credit terms)
INSERT INTO payments (payment_code, invoice_id, company_id, vendor_id, payment_method_id, amount, payment_date, reference_number, verification_status, status, notes, verified_by, verified_at, created_at, updated_at)
SELECT
    'PAY-GDAL-2025-003',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM payment_methods WHERE method_code = 'credit_terms'),
    81875.00,
    DATE_SUB(CURRENT_DATE(), INTERVAL 8 DAY),
    'CR-TERM-2025-GDAL-45678',
    'VERIFIED',
    'COMPLETED',
    'Payment via 30-day credit terms. Payment received within terms.',
    'Accounts Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 8 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY)
WHERE NOT EXISTS (SELECT 1 FROM payments WHERE payment_code = 'PAY-GDAL-2025-003');

-- Insert payment allocation for PAY-GDAL-2025-003
INSERT INTO payment_allocations (allocation_code, payment_id, invoice_id, company_id, allocated_amount, allocation_date, allocation_status, remarks, created_at, updated_at)
SELECT
    'ALLOC-PAY-GDAL-003-001',
    (SELECT id FROM payments WHERE payment_code = 'PAY-GDAL-2025-003'),
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-003'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    81875.00,
    DATE_SUB(CURRENT_DATE(), INTERVAL 8 DAY),
    'COMPLETED',
    'Full payment allocated to bio-pesticide order invoice',
    DATE_SUB(CURRENT_DATE(), INTERVAL 8 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 8 DAY)
WHERE NOT EXISTS (SELECT 1 FROM payment_allocations WHERE allocation_code = 'ALLOC-PAY-GDAL-003-001');

-- Insert pending payment for INV-GDAL-2025-002 (unpaid order - bank transfer pending)
INSERT INTO payments (payment_code, invoice_id, company_id, vendor_id, payment_method_id, amount, payment_date, reference_number, verification_status, status, notes, verified_by, verified_at, created_at, updated_at)
SELECT
    'PAY-GDAL-2025-002',
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM payment_methods WHERE method_code = 'bank_transfer'),
    48550.00,
    NULL,
    NULL,
    'PENDING',
    'UNPAID',
    'Awaiting bank transfer from customer. Invoice pending approval.',
    NULL,
    NULL,
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM payments WHERE payment_code = 'PAY-GDAL-2025-002');

-- Insert payment allocation for PAY-GDAL-2025-002
INSERT INTO payment_allocations (allocation_code, payment_id, invoice_id, company_id, allocated_amount, allocation_date, allocation_status, remarks, created_at, updated_at)
SELECT
    'ALLOC-PAY-GDAL-002-001',
    (SELECT id FROM payments WHERE payment_code = 'PAY-GDAL-2025-002'),
    (SELECT id FROM invoices WHERE invoice_code = 'INV-GDAL-2025-002'),
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    48550.00,
    NULL,
    'DRAFT',
    'Draft allocation pending invoice approval and payment confirmation',
    NOW(),
    NOW()
WHERE NOT EXISTS (SELECT 1 FROM payment_allocations WHERE allocation_code = 'ALLOC-PAY-GDAL-002-001');

-- Insert advance payment for future order (Green Delta Agro Ltd)
INSERT INTO payments (payment_code, invoice_id, company_id, vendor_id, payment_method_id, amount, payment_date, reference_number, verification_status, status, notes, verified_by, verified_at, created_at, updated_at)
SELECT
    'PAY-GDAL-2025-004',
    NULL,
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    (SELECT id FROM vendors WHERE vendor_code = 'VEN-ASH'),
    (SELECT id FROM payment_methods WHERE method_code = 'mobile_banking'),
    50000.00,
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    'BKASH-ADV-2025-GDAL-11234',
    'VERIFIED',
    'COMPLETED',
    'Advance payment for future agricultural inputs order. To be adjusted against upcoming invoices.',
    'Finance Manager',
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
WHERE NOT EXISTS (SELECT 1 FROM payments WHERE payment_code = 'PAY-GDAL-2025-004');

-- Insert payment allocation for advance payment
INSERT INTO payment_allocations (allocation_code, payment_id, invoice_id, company_id, allocated_amount, allocation_date, allocation_status, remarks, created_at, updated_at)
SELECT
    'ALLOC-PAY-GDAL-004-001',
    (SELECT id FROM payments WHERE payment_code = 'PAY-GDAL-2025-004'),
    NULL,
    (SELECT id FROM companies WHERE company_code = 'COMP-GDAL'),
    50000.00,
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    'PENDING',
    'Advance payment held in customer account. To be allocated against future invoices.',
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY),
    DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
WHERE NOT EXISTS (SELECT 1 FROM payment_allocations WHERE allocation_code = 'ALLOC-PAY-GDAL-004-001');
