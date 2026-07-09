package com.krishisheba.company.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.company.dto.CompanyRequest;
import com.krishisheba.company.dto.CompanyResponse;
import com.krishisheba.company.entity.Company;

@Component
public class CompanyMapper {

    public Company toEntity(CompanyRequest request) {
        Company company = new Company();
        update(company, request);
        return company;
    }

    public void update(Company company, CompanyRequest request) {
        company.setCompanyCode(valueOrCurrent(request.companyCode(), company.getCompanyCode()));
        company.setCompanyName(valueOrCurrent(request.companyName(), company.getCompanyName()));
        company.setCompanyType(valueOrDefault(request.companyType(), company.getCompanyType()));
        company.setEmail(request.email());
        company.setPhone(request.phone());
        company.setTradeLicenseNo(request.tradeLicenseNumber());
        company.setTinNo(valueOrDefault(request.taxNumber(), request.tinNo()));
        company.setBinNo(request.binNo());
        company.setLogoUrl(request.logoUrl());
        company.setAddressLine(request.addressLine1());
        company.setAddressLine2(request.addressLine2());
        company.setCity(request.city());
        company.setDistrict(request.district());
        company.setCountry(request.country());
        company.setPostalCode(request.postalCode());
        company.setDivision(request.division());
        company.setUpazila(request.upazila());
        company.setWebsite(request.website());
        company.setContactPersonName(request.contactPersonName());
        company.setContactPersonPhone(request.contactPersonPhone());
        company.setContactPersonEmail(request.contactPersonEmail());
        company.setStatus(valueOrDefault(request.status(), company.getStatus()));
    }

    public CompanyResponse toResponse(Company company) {
        return new CompanyResponse(company.getId(), company.getCompanyCode(), company.getCompanyName(),
                company.getCompanyType(), company.getEmail(), company.getPhone(), company.getTradeLicenseNo(),
                company.getTinNo(), company.getTinNo(), company.getBinNo(), company.getLogoUrl(),
                company.getAddressLine(), company.getAddressLine2(), company.getCity(), company.getDistrict(),
                company.getCountry(), company.getPostalCode(), company.getDivision(), company.getUpazila(),
                company.getWebsite(), company.getContactPersonName(), company.getContactPersonPhone(),
                company.getContactPersonEmail(), company.getStatus(), company.getCreatedAt(), company.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }
}
