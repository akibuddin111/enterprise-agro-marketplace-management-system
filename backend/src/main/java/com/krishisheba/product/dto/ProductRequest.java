package com.krishisheba.product.dto;

import jakarta.validation.constraints.NotBlank;

public record ProductRequest(
        @NotBlank String productCode,
        Long vendorId,
        Long categoryId,
        Long subcategoryId,
        Long brandId,
        Long unitId,
        @NotBlank String productName,
        String name,
        String slug,
        String shortDescription,
        String description,
        String sku,
        String barcode,
        String countryOfOrigin,
        String approvalStatus,
        String workflowStatus,
        String publishStatus,
        String lifecycleStatus,
        String status) {
}
