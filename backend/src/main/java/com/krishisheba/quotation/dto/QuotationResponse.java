package com.krishisheba.quotation.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record QuotationResponse(
        Long id,
        String quotationCode,
        Long companyId,
        String companyName,
        String workflowStatus,
        String lifecycleStatus,
        LocalDate validUntil,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
