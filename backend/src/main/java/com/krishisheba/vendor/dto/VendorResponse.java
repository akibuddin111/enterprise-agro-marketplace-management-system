package com.krishisheba.vendor.dto;

import java.time.LocalDateTime;
import java.util.List;

public record VendorResponse(
        Long id,
        String vendorCode,
        Long companyId,
        String companyName,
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
        String status,
        LocalDateTime approvedAt,
        String rejectionReason,
        String suspensionReason,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        List<Object> documents) {
}
