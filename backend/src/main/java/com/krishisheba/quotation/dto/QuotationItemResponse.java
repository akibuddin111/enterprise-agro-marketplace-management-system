package com.krishisheba.quotation.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record QuotationItemResponse(
        Long id,
        Long quotationId,
        Long variantId,
        String variantCode,
        Integer requestedQuantity,
        BigDecimal quotedPrice,
        Integer approvedQuantity,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
