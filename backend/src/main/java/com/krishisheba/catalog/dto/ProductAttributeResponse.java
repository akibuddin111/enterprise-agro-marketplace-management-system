package com.krishisheba.catalog.dto;

import java.time.LocalDateTime;

public record ProductAttributeResponse(
        Long id,
        String attributeCode,
        String attributeName,
        String name,
        String inputType,
        String description,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
