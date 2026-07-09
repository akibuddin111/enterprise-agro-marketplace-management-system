package com.krishisheba.order.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;

public record OrderRequest(
        @NotBlank String orderCode,
        Long companyId,
        String companyName,
        Long quotationId,
        String quotationCode,
        String approvalStatus,
        String lifecycleStatus,
        String financialStatus,
        String shipmentStatus,
        LocalDate orderDate,
        String notes,
        BigDecimal subtotal,
        BigDecimal taxTotal,
        BigDecimal discountTotal,
        BigDecimal grandTotal) {
}
