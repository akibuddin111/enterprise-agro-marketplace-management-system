CREATE TABLE IF NOT EXISTS invoices (
    id BIGINT NOT NULL AUTO_INCREMENT,
    invoice_code VARCHAR(80) NOT NULL,
    order_id BIGINT NULL,
    company_id BIGINT NULL,
    lifecycle_status VARCHAR(40) NOT NULL DEFAULT 'DRAFT',
    financial_status VARCHAR(40) NOT NULL DEFAULT 'UNPAID',
    invoice_date DATE NULL,
    due_date DATE NULL,
    subtotal DECIMAL(15,2) NULL,
    tax_total DECIMAL(15,2) NULL,
    discount_total DECIMAL(15,2) NULL,
    grand_total DECIMAL(15,2) NULL,
    paid_total DECIMAL(15,2) NULL,
    due_total DECIMAL(15,2) NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_invoices PRIMARY KEY (id),
    CONSTRAINT uk_invoices_code UNIQUE (invoice_code),
    CONSTRAINT fk_invoices_order FOREIGN KEY (order_id) REFERENCES orders (id),
    CONSTRAINT fk_invoices_company FOREIGN KEY (company_id) REFERENCES companies (id)
);

CREATE TABLE IF NOT EXISTS invoice_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    invoice_id BIGINT NOT NULL,
    product_id BIGINT NULL,
    variant_id BIGINT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(15,2) NULL,
    tax_amount DECIMAL(15,2) NULL,
    discount_amount DECIMAL(15,2) NULL,
    line_total DECIMAL(15,2) NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_invoice_items PRIMARY KEY (id),
    CONSTRAINT fk_invoice_items_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id),
    CONSTRAINT fk_invoice_items_product FOREIGN KEY (product_id) REFERENCES products (id),
    CONSTRAINT fk_invoice_items_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id)
);

CREATE INDEX idx_invoices_order_id ON invoices (order_id);
CREATE INDEX idx_invoices_company_id ON invoices (company_id);
CREATE INDEX idx_invoice_items_invoice_id ON invoice_items (invoice_id);
CREATE INDEX idx_invoice_items_product_id ON invoice_items (product_id);
CREATE INDEX idx_invoice_items_variant_id ON invoice_items (variant_id);
