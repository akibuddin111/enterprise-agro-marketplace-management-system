-- =====================================================
-- V29: Create Order Status History Table
-- =====================================================
-- This migration creates the order_status_history table
-- to track all status changes for orders
-- =====================================================

-- Create order_status_history table
CREATE TABLE IF NOT EXISTS order_status_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    status_type VARCHAR(40) NOT NULL COMMENT 'Type of status: LIFECYCLE, APPROVAL, FINANCIAL, SHIPMENT',
    old_status VARCHAR(40) COMMENT 'Previous status value',
    new_status VARCHAR(40) NOT NULL COMMENT 'New status value',
    changed_by VARCHAR(160) COMMENT 'User who made the change or SYSTEM',
    changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'When the change occurred',
    remarks VARCHAR(500) COMMENT 'Notes about the status change',
    ip_address VARCHAR(80) COMMENT 'IP address of the user who made the change',
    user_agent VARCHAR(500) COMMENT 'User agent of the client',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_order_id (order_id),
    INDEX idx_status_type (status_type),
    INDEX idx_changed_at (changed_at),
    INDEX idx_order_changed_at (order_id, changed_at),

    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Tracks all status changes for orders with full audit trail';

-- Add trigger for automatic updated_at (similar to other tables)
DELIMITER $$

CREATE TRIGGER trg_order_status_history_before_insert
BEFORE INSERT ON order_status_history
FOR EACH ROW
BEGIN
    SET NEW.created_at = COALESCE(NEW.created_at, NOW());
    SET NEW.updated_at = COALESCE(NEW.updated_at, NOW());
END$$

CREATE TRIGGER trg_order_status_history_before_update
BEFORE UPDATE ON order_status_history
FOR EACH ROW
BEGIN
    SET NEW.updated_at = NOW();
END$$

DELIMITER ;
