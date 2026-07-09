package com.krishisheba.iam.dto;

import jakarta.validation.constraints.NotNull;

public record RolePermissionRequest(
        @NotNull(message = "roleId is required")
        Long roleId,
        @NotNull(message = "permissionId is required")
        Long permissionId) {
}
