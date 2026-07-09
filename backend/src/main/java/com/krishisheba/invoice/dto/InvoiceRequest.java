package com.krishisheba.invoice.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;

public record InvoiceRequest(
        @NotBlank String invoiceCode,
        Long orderId,
        String orderCode,
        Long companyId,
        String companyName,
        String lifecycleStatus,
        String financialStatus,
        LocalDate invoiceDate,
        LocalDate dueDate,
        BigDecimal subtotal,
        BigDecimal taxTotal,
        BigDecimal discountTotal,
        BigDecimal grandTotal,
        BigDecimal paidTotal,
        BigDecimal dueTotal) {
}
