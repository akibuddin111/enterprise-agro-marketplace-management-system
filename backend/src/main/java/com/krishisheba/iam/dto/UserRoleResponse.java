package com.krishisheba.iam.dto;

import java.time.LocalDateTime;

public record UserRoleResponse(
        Long id,
        Long userId,
        String userCode,
        String fullName,
        Long roleId,
        String roleCode,
        String roleName,
        LocalDateTime createdAt) {
}
