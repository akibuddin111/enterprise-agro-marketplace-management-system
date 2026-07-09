package com.krishisheba.catalog.dto;

import java.time.LocalDateTime;

public record CategoryResponse(
        Long id,
        String categoryCode,
        String name,
        String slug,
        String description,
        String imageUrl,
        Integer sortOrder,
        String approvalStatus,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
