package com.krishisheba.inventory.dto;

import java.time.LocalDateTime;

public record InventoryLevelResponse(
        Long id,
        Long productId,
        String productName,
        Long productVariantId,
        String productVariantCode,
        Long warehouseId,
        String warehouseName,
        Integer availableQty,
        Integer reservedQty,
        Integer damagedQty,
        Integer reorderLevel,
        String lifecycleStatus,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
