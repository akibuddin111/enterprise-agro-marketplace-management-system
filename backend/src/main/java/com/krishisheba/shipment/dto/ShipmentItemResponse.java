package com.krishisheba.shipment.dto;

public record ShipmentItemResponse(
        Long id,
        Long orderItemId,
        Long productVariantId,
        String productVariantName,
        Integer quantity) {
}
