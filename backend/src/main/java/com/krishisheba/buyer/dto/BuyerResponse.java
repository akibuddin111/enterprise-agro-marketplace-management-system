package com.krishisheba.buyer.dto;

import java.time.LocalDateTime;

public record BuyerResponse(
        Long id,
        String buyerCode,
        String buyerName,
        String buyerType,
        String contactPerson,
        String phone,
        String email,
        String address,
        String district,
        String division,
        String tradeLicenseNo,
        String tinNo,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
