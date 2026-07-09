package com.krishisheba.iam.dto;

import java.time.LocalDateTime;

public record RoleResponse(
        Long id,
        String code,
        String name,
        String description,
        Boolean systemRole,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
