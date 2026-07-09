package com.krishisheba.workflow.dto;

import java.time.LocalDateTime;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ApprovalRequest(
        @NotBlank String approvalCode,
        @NotBlank String entityType,
        @NotNull @Min(1) Long entityId,
        @NotBlank String entityCode,
        @NotBlank String requestedBy,
        @NotBlank String approvalLevel,
        String approvalStatus,
        String remarks,
        String actionBy,
        LocalDateTime actionAt) {
}
