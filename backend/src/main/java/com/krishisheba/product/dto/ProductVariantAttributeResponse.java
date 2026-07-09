package com.krishisheba.product.dto;

import java.time.LocalDateTime;

public record ProductVariantAttributeResponse(
        Long id,
        Long variantId,
        String variantCode,
        Long attributeId,
        String attributeName,
        Long attributeValueId,
        String attributeValue,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
