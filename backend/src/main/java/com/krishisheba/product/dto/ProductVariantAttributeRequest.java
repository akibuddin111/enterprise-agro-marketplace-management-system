package com.krishisheba.product.dto;

public record ProductVariantAttributeRequest(
        Long variantId,
        Long attributeId,
        Long attributeValueId) {
}
