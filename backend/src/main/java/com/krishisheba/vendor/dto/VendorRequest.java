package com.krishisheba.vendor.dto;

import jakarta.validation.constraints.NotBlank;

public record VendorRequest(
        @NotBlank
        String vendorCode,
        Long companyId,
        String companyName,
        @NotBlank
        String vendorName,
        String vendorType,
        String registrationNo,
        String tradeLicenseNo,
        String tinNo,
        String contactPersonName,
        String contactPersonPhone,
        String contactPersonEmail,
        String onboardingStatus,
        String approvalStatus,
        String lifecycleStatus,
        String status) {
}
