-- Migration V28: Add totals and notes fields to orders table
-- This version is compatible with MySQL
-- These fields are required for Phase 1 (Foundation) of the workflow implementation

-- Add notes field for order notes/customer comments
ALTER TABLE orders
ADD COLUMN notes VARCHAR(1000) NULL
COMMENT 'Order notes and customer comments';

-- Add subtotal field for order subtotal (before tax and discounts)
ALTER TABLE orders
ADD COLUMN subtotal DECIMAL(15,2) NOT NULL DEFAULT 0.00
COMMENT 'Order subtotal (sum of line items)';

-- Add tax_total field for total tax amount
ALTER TABLE orders
ADD COLUMN tax_total DECIMAL(15,2) NOT NULL DEFAULT 0.00
COMMENT 'Total tax amount for the order';

-- Add discount_total field for total discount amount
ALTER TABLE orders
ADD COLUMN discount_total DECIMAL(15,2) NOT NULL DEFAULT 0.00
COMMENT 'Total discount amount applied to the order';

-- Add grand_total field for final order total
ALTER TABLE orders
ADD COLUMN grand_total DECIMAL(15,2) NOT NULL DEFAULT 0.00
COMMENT 'Final order total (subtotal + tax - discount)';

-- Add indexes for frequently queried fields
CREATE INDEX idx_orders_lifecycle_status ON orders(lifecycle_status);
CREATE INDEX idx_orders_financial_status ON orders(financial_status);
CREATE INDEX idx_orders_shipment_status ON orders(shipment_status);

-- Add comment on table
ALTER TABLE orders COMMENT = 'Customer orders with workflow status tracking and financial totals';
