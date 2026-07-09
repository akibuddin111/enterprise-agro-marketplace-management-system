package com.krishisheba.cart.dto;

import java.math.BigDecimal;

public record CartItemRequest(
        Long cartId,
        Long productId,
        String productName,
        Long variantId,
        String variantCode,
        Integer quantity,
        BigDecimal unitPrice) {
}
