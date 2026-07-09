CREATE TABLE IF NOT EXISTS quotations (
    id BIGINT NOT NULL AUTO_INCREMENT,
    quotation_code VARCHAR(80) NOT NULL,
    company_id BIGINT NULL,
    workflow_status VARCHAR(40) NOT NULL DEFAULT 'DRAFT',
    lifecycle_status VARCHAR(40) NOT NULL DEFAULT 'OPEN',
    valid_until DATE NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_quotations PRIMARY KEY (id),
    CONSTRAINT uk_quotations_code UNIQUE (quotation_code),
    CONSTRAINT fk_quotations_company FOREIGN KEY (company_id) REFERENCES companies (id)
);

CREATE TABLE IF NOT EXISTS quotation_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    quotation_id BIGINT NOT NULL,
    variant_id BIGINT NULL,
    requested_quantity INT NOT NULL,
    quoted_price DECIMAL(15,2) NULL,
    approved_quantity INT NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_quotation_items PRIMARY KEY (id),
    CONSTRAINT fk_quotation_items_quotation FOREIGN KEY (quotation_id) REFERENCES quotations (id),
    CONSTRAINT fk_quotation_items_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id)
);

CREATE INDEX idx_quotations_company_id ON quotations (company_id);
CREATE INDEX idx_quotation_items_quotation_id ON quotation_items (quotation_id);
CREATE INDEX idx_quotation_items_variant_id ON quotation_items (variant_id);
