package com.krishisheba.product.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductVariantResponse(
        Long id,
        String variantCode,
        Long productId,
        String productName,
        String sku,
        String barcode,
        BigDecimal price,
        BigDecimal costPrice,
        BigDecimal stockQuantity,
        String approvalStatus,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
