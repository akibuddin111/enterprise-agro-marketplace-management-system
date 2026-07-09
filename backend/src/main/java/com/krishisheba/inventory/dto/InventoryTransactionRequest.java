package com.krishisheba.inventory.dto;

import jakarta.validation.constraints.NotBlank;

public record InventoryTransactionRequest(
        Long productId,
        String productName,
        Long variantId,
        String variantCode,
        Long warehouseId,
        String warehouseName,
        @NotBlank String transactionType,
        String referenceType,
        String referenceId,
        Integer quantityChange,
        Integer beforeQuantity,
        Integer afterQuantity,
        String notes) {
}
