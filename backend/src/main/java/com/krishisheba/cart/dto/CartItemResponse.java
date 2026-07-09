package com.krishisheba.cart.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record CartItemResponse(
        Long id,
        Long cartId,
        Long productId,
        String productName,
        Long variantId,
        String variantCode,
        Integer quantity,
        BigDecimal unitPrice,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
