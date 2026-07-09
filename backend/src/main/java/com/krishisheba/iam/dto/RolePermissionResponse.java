package com.krishisheba.iam.dto;

import java.time.LocalDateTime;

public record RolePermissionResponse(
        Long id,
        Long roleId,
        String roleCode,
        Long permissionId,
        String permissionCode,
        String moduleName,
        LocalDateTime createdAt) {
}
