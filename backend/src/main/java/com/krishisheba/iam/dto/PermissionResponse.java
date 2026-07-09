package com.krishisheba.iam.dto;

import java.time.LocalDateTime;

public record PermissionResponse(
        Long id,
        String code,
        String name,
        String moduleName,
        String description,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
