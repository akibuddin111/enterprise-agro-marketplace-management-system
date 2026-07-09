package com.krishisheba.catalog.dto;

import java.time.LocalDateTime;

public record ProductAttributeValueResponse(
        Long id,
        String attributeValueCode,
        Long attributeId,
        String attributeName,
        String value,
        Integer sortOrder,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
