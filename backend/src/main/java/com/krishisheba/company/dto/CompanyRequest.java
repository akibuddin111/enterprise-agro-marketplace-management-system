package com.krishisheba.company.dto;

import jakarta.validation.constraints.NotBlank;

public record CompanyRequest(
        @NotBlank
        String companyCode,
        @NotBlank
        String companyName,
        @NotBlank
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
        String status) {
}
