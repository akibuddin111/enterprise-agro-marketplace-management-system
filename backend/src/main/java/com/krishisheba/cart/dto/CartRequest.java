package com.krishisheba.cart.dto;

import jakarta.validation.constraints.NotBlank;

public record CartRequest(
        @NotBlank String cartCode,
        Long companyId,
        String companyName,
        Long userId,
        String userName,
        String status) {
}
