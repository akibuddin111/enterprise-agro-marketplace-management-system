package com.krishisheba.cart.dto;

import java.time.LocalDateTime;

public record CartResponse(
        Long id,
        String cartCode,
        Long companyId,
        String companyName,
        Long userId,
        String userName,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
