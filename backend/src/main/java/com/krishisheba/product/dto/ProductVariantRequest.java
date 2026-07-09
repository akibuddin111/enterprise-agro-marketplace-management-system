package com.krishisheba.product.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;

public record ProductVariantRequest(
        @NotBlank String variantCode,
        Long productId,
        String productName,
        String variantName,
        String sku,
        String barcode,
        BigDecimal price,
        BigDecimal unitPrice,
        BigDecimal costPrice,
        BigDecimal stockQuantity,
        String approvalStatus,
        String status) {
}
