package com.krishisheba.inventory.dto;

public record InventoryLevelRequest(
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
        String status) {
}
