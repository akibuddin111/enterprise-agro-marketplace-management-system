package com.krishisheba.catalog.dto;

import java.time.LocalDateTime;

public record UnitResponse(
        Long id,
        String unitCode,
        String unitName,
        String name,
        String shortName,
        String description,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
