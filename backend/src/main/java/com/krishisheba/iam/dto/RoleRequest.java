package com.krishisheba.iam.dto;

import jakarta.validation.constraints.NotBlank;

public record RoleRequest(
        @NotBlank String code,
        @NotBlank String name,
        String description,
        Boolean systemRole,
        String status) {
}
