package com.krishisheba.iam.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record UserRequest(
        @NotBlank String userCode,
        @NotBlank String fullName,
        @NotBlank @Email String email,
        @NotBlank String phone,
        String passwordHash,
        String userType,
        String status) {
}
