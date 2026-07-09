package com.krishisheba.invoice.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record InvoiceResponse(
        Long id,
        String invoiceCode,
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
        BigDecimal dueTotal,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        List<InvoiceItemResponse> items) {
}
