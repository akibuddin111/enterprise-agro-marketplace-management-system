package com.krishisheba.catalog.dto;

import jakarta.validation.constraints.NotBlank;

public record ProductAttributeValueRequest(
        @NotBlank
        String attributeValueCode,
        Long attributeId,
        String attributeName,
        @NotBlank
        String value,
        Integer sortOrder,
        String status) {
}
