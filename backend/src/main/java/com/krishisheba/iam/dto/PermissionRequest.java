package com.krishisheba.iam.dto;

import jakarta.validation.constraints.NotBlank;

public record PermissionRequest(
        @NotBlank String code,
        @NotBlank String name,
        @NotBlank String moduleName,
        String description,
        String status) {
}
