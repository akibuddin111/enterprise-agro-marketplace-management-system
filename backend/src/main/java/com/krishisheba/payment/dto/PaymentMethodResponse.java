package com.krishisheba.payment.dto;

public record PaymentMethodResponse(
        Long id,
        String methodCode,
        String name,
        String status) {
}
