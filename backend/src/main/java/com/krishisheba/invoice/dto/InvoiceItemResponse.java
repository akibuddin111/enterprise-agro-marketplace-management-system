package com.krishisheba.invoice.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record InvoiceItemResponse(
        Long id,
        Long invoiceId,
        String productName,
        Long variantId,
        String variantCode,
        Integer quantity,
        BigDecimal unitPrice,
        BigDecimal totalPrice,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
