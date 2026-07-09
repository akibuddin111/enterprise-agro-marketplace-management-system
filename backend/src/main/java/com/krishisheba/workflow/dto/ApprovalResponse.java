package com.krishisheba.workflow.dto;

import java.time.LocalDateTime;

public record ApprovalResponse(
        Long id,
        String approvalCode,
        String entityType,
        Long entityId,
        String entityCode,
        String requestedBy,
        String approvalLevel,
        String approvalStatus,
        String remarks,
        String actionBy,
        LocalDateTime actionAt,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
