package com.krishisheba.inventory.dto;

import jakarta.validation.constraints.NotBlank;

public record WarehouseRequest(
        @NotBlank String warehouseCode,
        Long companyId,
        String companyName,
        @NotBlank String warehouseName,
        String location,
        String status) {
}
