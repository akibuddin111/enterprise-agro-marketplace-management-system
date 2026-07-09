package com.krishisheba.quotation.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;

public record QuotationRequest(
        @NotBlank String quotationCode,
        Long companyId,
        String companyName,
        String workflowStatus,
        String lifecycleStatus,
        LocalDate validUntil) {
}
