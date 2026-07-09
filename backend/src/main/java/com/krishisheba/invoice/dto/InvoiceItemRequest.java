package com.krishisheba.invoice.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record InvoiceItemRequest(
        Long invoiceId,
        Long variantId,
        String variantCode,
        @NotNull @Min(1) Integer quantity,
        BigDecimal unitPrice,
        BigDecimal totalPrice) {
}
