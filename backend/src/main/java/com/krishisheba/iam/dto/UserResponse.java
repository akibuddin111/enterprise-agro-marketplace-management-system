package com.krishisheba.iam.dto;

import java.time.LocalDateTime;

public record UserResponse(
        Long id,
        String userCode,
        String fullName,
        String email,
        String phone,
        String userType,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
