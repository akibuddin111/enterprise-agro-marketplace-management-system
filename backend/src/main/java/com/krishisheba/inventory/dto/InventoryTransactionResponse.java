package com.krishisheba.inventory.dto;

import java.time.LocalDateTime;

public record InventoryTransactionResponse(
        Long id,
        String transactionCode,
        Long productId,
        String productName,
        Long variantId,
        String variantCode,
        Long warehouseId,
        String warehouseName,
        String transactionType,
        String referenceType,
        String referenceId,
        Integer quantityChange,
        Integer beforeQuantity,
        Integer afterQuantity,
        String notes,
        LocalDateTime createdAt) {
}
