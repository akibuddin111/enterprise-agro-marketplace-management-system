package com.krishisheba.shipment.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ShipmentItemRequest(
        Long id,
        Long orderItemId,
        Long productVariantId,
        @NotBlank String productVariantName,
        @NotNull @Min(1) Integer quantity) {
}
