package com.krishisheba.catalog.dto;

import jakarta.validation.constraints.NotBlank;

public record CategoryRequest(
        @NotBlank
        String categoryCode,
        @NotBlank
        String name,
        String slug,
        String description,
        String imageUrl,
        Integer sortOrder,
        String approvalStatus,
        String status) {
}
