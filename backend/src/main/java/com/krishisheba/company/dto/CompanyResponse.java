package com.krishisheba.company.dto;

import java.time.LocalDateTime;

public record CompanyResponse(
        Long id,
        String companyCode,
        String companyName,
        String companyType,
        String email,
        String phone,
        String tradeLicenseNumber,
        String taxNumber,
        String tinNo,
        String binNo,
        String logoUrl,
        String addressLine1,
        String addressLine2,
        String city,
        String district,
        String country,
        String postalCode,
        String division,
        String upazila,
        String website,
        String contactPersonName,
        String contactPersonPhone,
        String contactPersonEmail,
        String status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
