package com.krishisheba.catalog.dto;

import java.time.LocalDateTime;

public record BrandResponse(
        Long id,
        String brandCode,
        String brandName,
        String name,
        String slug,
        String description,
        String logoUrl,
        String approvalStatus,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
