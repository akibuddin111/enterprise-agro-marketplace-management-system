package com.krishisheba.catalog.dto;

import jakarta.validation.constraints.NotBlank;

public record BrandRequest(
        @NotBlank
        String brandCode,
        @NotBlank
        String brandName,
        String name,
        String slug,
        String description,
        String logoUrl,
        String approvalStatus,
        String status) {
}
