package com.krishisheba.inventory.dto;

import java.time.LocalDateTime;

public record WarehouseResponse(
        Long id,
        String warehouseCode,
        Long companyId,
        String companyName,
        String warehouseName,
        String location,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
