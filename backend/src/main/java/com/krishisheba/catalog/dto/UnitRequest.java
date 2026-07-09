package com.krishisheba.catalog.dto;

import jakarta.validation.constraints.NotBlank;

public record UnitRequest(
        @NotBlank
        String unitCode,
        @NotBlank
        String unitName,
        String name,
        String shortName,
        String description,
        String status) {
}
