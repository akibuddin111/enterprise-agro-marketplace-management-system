CREATE TABLE IF NOT EXISTS shipments (
    id BIGINT NOT NULL AUTO_INCREMENT,
    shipment_code VARCHAR(80) NOT NULL,
    order_id BIGINT NULL,
    vendor_id BIGINT NULL,
    warehouse_id BIGINT NULL,
    company_id BIGINT NULL,
    shipping_address_label VARCHAR(180) NULL,
    shipment_status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
    courier_name VARCHAR(160) NULL,
    tracking_number VARCHAR(160) NULL,
    dispatch_date DATE NULL,
    estimated_delivery_date DATE NULL,
    delivered_date DATE NULL,
    notes VARCHAR(500) NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_shipments PRIMARY KEY (id),
    CONSTRAINT uk_shipments_code UNIQUE (shipment_code),
    CONSTRAINT fk_shipments_order FOREIGN KEY (order_id) REFERENCES orders (id),
    CONSTRAINT fk_shipments_vendor FOREIGN KEY (vendor_id) REFERENCES vendors (id),
    CONSTRAINT fk_shipments_warehouse FOREIGN KEY (warehouse_id) REFERENCES warehouses (id),
    CONSTRAINT fk_shipments_company FOREIGN KEY (company_id) REFERENCES companies (id)
);

CREATE TABLE IF NOT EXISTS shipment_items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    shipment_id BIGINT NOT NULL,
    order_item_id BIGINT NULL,
    product_variant_id BIGINT NULL,
    product_variant_name VARCHAR(180) NULL,
    quantity INT NOT NULL,
    CONSTRAINT pk_shipment_items PRIMARY KEY (id),
    CONSTRAINT fk_shipment_items_shipment FOREIGN KEY (shipment_id) REFERENCES shipments (id),
    CONSTRAINT fk_shipment_items_order_item FOREIGN KEY (order_item_id) REFERENCES order_items (id),
    CONSTRAINT fk_shipment_items_variant FOREIGN KEY (product_variant_id) REFERENCES product_variants (id)
);

CREATE TABLE IF NOT EXISTS shipment_status_history (
    id BIGINT NOT NULL AUTO_INCREMENT,
    shipment_id BIGINT NOT NULL,
    old_status VARCHAR(40) NULL,
    new_status VARCHAR(40) NOT NULL,
    remarks VARCHAR(500) NOT NULL,
    changed_by VARCHAR(160) NOT NULL,
    changed_at DATETIME NOT NULL,
    CONSTRAINT pk_shipment_status_history PRIMARY KEY (id),
    CONSTRAINT fk_shipment_status_history_shipment FOREIGN KEY (shipment_id) REFERENCES shipments (id)
);

CREATE INDEX idx_shipments_order_id ON shipments (order_id);
CREATE INDEX idx_shipments_vendor_id ON shipments (vendor_id);
CREATE INDEX idx_shipments_warehouse_id ON shipments (warehouse_id);
CREATE INDEX idx_shipments_company_id ON shipments (company_id);
CREATE INDEX idx_shipment_items_shipment_id ON shipment_items (shipment_id);
CREATE INDEX idx_shipment_items_order_item_id ON shipment_items (order_item_id);
CREATE INDEX idx_shipment_items_variant_id ON shipment_items (product_variant_id);
CREATE INDEX idx_shipment_status_history_shipment_id ON shipment_status_history (shipment_id);
