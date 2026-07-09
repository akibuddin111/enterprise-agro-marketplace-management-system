package com.krishisheba.buyer.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record BuyerRequest(
        String buyerCode,
        @NotBlank
        String buyerName,
        @NotBlank
        String buyerType,
        @NotBlank
        String contactPerson,
        @NotBlank
        @Pattern(regexp = "^\\+?[0-9]{10,15}$", message = "Phone number must be valid")
        String phone,
        @Email(message = "Email must be valid")
        String email,
        String address,
        String district,
        String division,
        String tradeLicenseNo,
        String tinNo,
        String status) {
}
