package com.krishisheba.product.dto;

import java.time.LocalDateTime;

public record ProductResponse(
        Long id,
        String productCode,
        Long vendorId,
        String vendorName,
        Long categoryId,
        String categoryName,
        Long subcategoryId,
        String subcategoryName,
        Long brandId,
        String brandName,
        Long unitId,
        String unitName,
        String productName,
        String name,
        String shortDescription,
        String description,
        String workflowStatus,
        String approvalStatus,
        String lifecycleStatus,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
