CREATE TABLE IF NOT EXISTS orders (
    id BIGINT NOT NULL AUTO_INCREMENT,
    order_code VARCHAR(80) NOT NULL,
    company_id BIGINT NULL,
    quotation_id BIGINT NULL,
    approval_status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
    lifecycle_status VARCHAR(40) NOT NULL DEFAULT 'DRAFT',
    financial_status VARCHAR(40) NOT NULL DEFAULT 'UNPAID',
    shipment_status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
    order_date DATE NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_orders PRIMARY KEY (id),
    CONSTRAINT uk_orders_code UNIQUE (order_code),
    CONSTRAINT fk_orders_company FOREIGN KEY (company_id) REFERENCES companies (id),
    CONSTRAINT fk_orders_quotation FOREIGN KEY (quotation_id) REFERENCES quotations (id)
);

CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NULL,
    variant_id BIGINT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(15,2) NULL,
    discount_amount DECIMAL(15,2) NULL,
    tax_amount DECIMAL(15,2) NULL,
    line_total DECIMAL(15,2) NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_order_items PRIMARY KEY (id),
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders (id),
    CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products (id),
    CONSTRAINT fk_order_items_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id)
);

CREATE INDEX idx_orders_company_id ON orders (company_id);
CREATE INDEX idx_orders_quotation_id ON orders (quotation_id);
CREATE INDEX idx_order_items_order_id ON order_items (order_id);
CREATE INDEX idx_order_items_product_id ON order_items (product_id);
CREATE INDEX idx_order_items_variant_id ON order_items (variant_id);
