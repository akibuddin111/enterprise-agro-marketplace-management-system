package com.krishisheba.quotation.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record QuotationItemRequest(
        Long quotationId,
        Long variantId,
        String variantCode,
        @NotNull @Min(1) Integer requestedQuantity,
        BigDecimal quotedPrice,
        Integer approvedQuantity) {
}
