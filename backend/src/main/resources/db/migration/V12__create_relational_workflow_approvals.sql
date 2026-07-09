CREATE TABLE IF NOT EXISTS approvals (
    id BIGINT NOT NULL AUTO_INCREMENT,
    approval_code VARCHAR(80) NOT NULL,
    entity_type VARCHAR(40) NOT NULL,
    entity_id BIGINT NOT NULL,
    entity_code VARCHAR(120) NOT NULL,
    requested_by VARCHAR(160) NOT NULL,
    approval_level VARCHAR(120) NOT NULL,
    approval_status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
    remarks VARCHAR(500) NULL,
    action_by VARCHAR(160) NULL,
    action_at DATETIME NULL,
    created_at DATETIME NULL,
    updated_at DATETIME NULL,
    CONSTRAINT pk_approvals PRIMARY KEY (id),
    CONSTRAINT uk_approvals_code UNIQUE (approval_code)
);

CREATE INDEX idx_approvals_entity_type ON approvals (entity_type);
CREATE INDEX idx_approvals_entity_id ON approvals (entity_id);
CREATE INDEX idx_approvals_approval_status ON approvals (approval_status);
