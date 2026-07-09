package com.krishisheba.catalog.dto;

import jakarta.validation.constraints.NotBlank;

public record ProductAttributeRequest(
        @NotBlank
        String attributeCode,
        @NotBlank
        String attributeName,
        String name,
        String inputType,
        String description,
        String status) {
}
