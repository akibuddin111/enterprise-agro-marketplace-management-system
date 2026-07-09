package com.krishisheba.iam.dto;

import jakarta.validation.constraints.NotNull;

public record UserRoleRequest(
        @NotNull(message = "userId is required")
        Long userId,
        @NotNull(message = "roleId is required")
        Long roleId) {
}
