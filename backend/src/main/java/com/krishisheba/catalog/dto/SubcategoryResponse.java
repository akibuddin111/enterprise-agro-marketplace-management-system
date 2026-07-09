package com.krishisheba.catalog.dto;

import java.time.LocalDateTime;

public record SubcategoryResponse(
        Long id,
        String subcategoryCode,
        Long categoryId,
        String categoryName,
        String subcategoryName,
        String name,
        String slug,
        String description,
        Integer sortOrder,
        String approvalStatus,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
