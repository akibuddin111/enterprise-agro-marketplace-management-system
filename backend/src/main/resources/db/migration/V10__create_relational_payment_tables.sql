CREATE TABLE IF NOT EXISTS payment_methods (
    id BIGINT NOT NULL AUTO_INCREMENT,
    method_code VARCHAR(80) NOT NULL,
    name VARCHAR(120) NOT NULL,
    description VARCHAR(300) NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'ACTIVE',
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_payment_methods PRIMARY KEY (id),
    CONSTRAINT uk_payment_methods_code UNIQUE (method_code)
);

CREATE TABLE IF NOT EXISTS payments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    payment_code VARCHAR(80) NOT NULL,
    invoice_id BIGINT NULL,
    company_id BIGINT NULL,
    vendor_id BIGINT NULL,
    payment_method_id BIGINT NULL,
    amount DECIMAL(15,2) NOT NULL,
    payment_date DATE NULL,
    reference_number VARCHAR(160) NULL,
    verification_status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
    status VARCHAR(40) NOT NULL DEFAULT 'UNPAID',
    notes VARCHAR(500) NULL,
    verified_by VARCHAR(160) NULL,
    verified_at DATETIME NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_payments PRIMARY KEY (id),
    CONSTRAINT uk_payments_code UNIQUE (payment_code),
    CONSTRAINT fk_payments_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id),
    CONSTRAINT fk_payments_company FOREIGN KEY (company_id) REFERENCES companies (id),
    CONSTRAINT fk_payments_vendor FOREIGN KEY (vendor_id) REFERENCES vendors (id),
    CONSTRAINT fk_payments_method FOREIGN KEY (payment_method_id) REFERENCES payment_methods (id)
);

CREATE TABLE IF NOT EXISTS payment_allocations (
    id BIGINT NOT NULL AUTO_INCREMENT,
    allocation_code VARCHAR(80) NOT NULL,
    payment_id BIGINT NULL,
    invoice_id BIGINT NULL,
    company_id BIGINT NULL,
    allocated_amount DECIMAL(15,2) NOT NULL,
    allocation_date DATE NULL,
    allocation_status VARCHAR(40) NOT NULL DEFAULT 'DRAFT',
    remarks VARCHAR(500) NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_payment_allocations PRIMARY KEY (id),
    CONSTRAINT uk_payment_allocations_code UNIQUE (allocation_code),
    CONSTRAINT fk_payment_allocations_payment FOREIGN KEY (payment_id) REFERENCES payments (id),
    CONSTRAINT fk_payment_allocations_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id),
    CONSTRAINT fk_payment_allocations_company FOREIGN KEY (company_id) REFERENCES companies (id)
);

CREATE INDEX idx_payments_invoice_id ON payments (invoice_id);
CREATE INDEX idx_payments_company_id ON payments (company_id);
CREATE INDEX idx_payments_vendor_id ON payments (vendor_id);
CREATE INDEX idx_payments_payment_method_id ON payments (payment_method_id);
CREATE INDEX idx_payment_allocations_payment_id ON payment_allocations (payment_id);
CREATE INDEX idx_payment_allocations_invoice_id ON payment_allocations (invoice_id);
CREATE INDEX idx_payment_allocations_company_id ON payment_allocations (company_id);

INSERT INTO payment_methods (method_code, name, description, status, created_at, updated_at)
SELECT 'bank_transfer', 'Bank Transfer', 'Bank transfer settlement', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM payment_methods WHERE method_code = 'bank_transfer');

INSERT INTO payment_methods (method_code, name, description, status, created_at, updated_at)
SELECT 'mobile_banking', 'Mobile Banking', 'Mobile financial service settlement', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM payment_methods WHERE method_code = 'mobile_banking');

INSERT INTO payment_methods (method_code, name, description, status, created_at, updated_at)
SELECT 'cheque', 'Cheque', 'Cheque payment settlement', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM payment_methods WHERE method_code = 'cheque');

INSERT INTO payment_methods (method_code, name, description, status, created_at, updated_at)
SELECT 'credit_terms', 'Credit Terms', 'Credit terms settlement', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM payment_methods WHERE method_code = 'credit_terms');
