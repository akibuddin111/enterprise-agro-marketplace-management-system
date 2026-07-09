package com.krishisheba.catalog.dto;

import jakarta.validation.constraints.NotBlank;

public record SubcategoryRequest(
        @NotBlank
        String subcategoryCode,
        Long categoryId,
        String categoryName,
        @NotBlank
        String subcategoryName,
        String name,
        String slug,
        String description,
        Integer sortOrder,
        String approvalStatus,
        String status) {
}
