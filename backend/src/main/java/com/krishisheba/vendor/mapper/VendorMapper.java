package com.krishisheba.vendor.mapper;

import java.util.List;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.vendor.dto.VendorRequest;
import com.krishisheba.vendor.dto.VendorResponse;
import com.krishisheba.vendor.entity.Vendor;

@Component
public class VendorMapper {

    public Vendor toEntity(VendorRequest request, Company company) {
        Vendor vendor = new Vendor();
        update(vendor, request, company);
        return vendor;
    }

    public void update(Vendor vendor, VendorRequest request, Company company) {
        vendor.setVendorCode(valueOrCurrent(request.vendorCode(), vendor.getVendorCode()));
        vendor.setCompany(company);
        vendor.setVendorName(valueOrCurrent(request.vendorName(), vendor.getVendorName()));
        vendor.setVendorType(request.vendorType());
        vendor.setRegistrationNo(request.registrationNo());
        vendor.setTradeLicenseNo(request.tradeLicenseNo());
        vendor.setTinNo(request.tinNo());
        vendor.setContactPersonName(request.contactPersonName());
        vendor.setContactPersonPhone(request.contactPersonPhone());
        vendor.setContactPersonEmail(request.contactPersonEmail());
        vendor.setOnboardingStatus(valueOrDefault(request.onboardingStatus(), vendor.getOnboardingStatus()));
        vendor.setApprovalStatus(valueOrDefault(request.approvalStatus(), vendor.getApprovalStatus()));
        vendor.setLifecycleStatus(valueOrDefault(request.lifecycleStatus(), vendor.getLifecycleStatus()));
        vendor.setStatus(valueOrDefault(request.status(), vendor.getStatus()));
    }

    public VendorResponse toResponse(Vendor vendor) {
        Company company = vendor.getCompany();
        return new VendorResponse(vendor.getId(), vendor.getVendorCode(), company == null ? null : company.getId(),
                company == null ? null : company.getCompanyName(), vendor.getVendorName(), vendor.getVendorType(),
                vendor.getRegistrationNo(), vendor.getTradeLicenseNo(), vendor.getTinNo(), vendor.getContactPersonName(),
                vendor.getContactPersonPhone(), vendor.getContactPersonEmail(), vendor.getOnboardingStatus(),
                vendor.getApprovalStatus(), vendor.getLifecycleStatus(), vendor.getStatus(), vendor.getApprovedAt(),
                vendor.getRejectionReason(), vendor.getSuspensionReason(), vendor.getCreatedAt(), vendor.getUpdatedAt(),
                List.of());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }
}
