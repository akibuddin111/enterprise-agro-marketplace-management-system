package com.krishisheba.vendor.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.vendor.dao.VendorDao;
import com.krishisheba.vendor.dto.VendorRequest;
import com.krishisheba.vendor.dto.VendorResponse;
import com.krishisheba.vendor.entity.Vendor;
import com.krishisheba.vendor.mapper.VendorMapper;

@Service
public class VendorService {

    private final VendorDao vendorDao;
    private final CompanyDao companyDao;
    private final VendorMapper mapper;

    public VendorService(VendorDao vendorDao, CompanyDao companyDao, VendorMapper mapper) {
        this.vendorDao = vendorDao;
        this.companyDao = companyDao;
        this.mapper = mapper;
    }

    public List<VendorResponse> getAll(Map<String, String> filters) {
        return vendorDao.findAll().stream()
                .filter(vendor -> matches(vendor, filters))
                .map(mapper::toResponse)
                .toList();
    }

    public VendorResponse getById(Long id) {
        return mapper.toResponse(vendorDao.findById(id));
    }

    public VendorResponse create(VendorRequest request) {
        Company company = request.companyId() == null ? null : companyDao.findById(request.companyId());
        return mapper.toResponse(vendorDao.save(mapper.toEntity(request, company)));
    }

    public VendorResponse update(Long id, VendorRequest request) {
        Vendor vendor = vendorDao.findById(id);
        Company company = request.companyId() == null ? vendor.getCompany() : companyDao.findById(request.companyId());
        mapper.update(vendor, request, company);
        vendorDao.update(vendor);
        return mapper.toResponse(vendor);
    }

    public void delete(Long id) {
        Vendor vendor = vendorDao.findById(id);
        vendor.setLifecycleStatus("DELETED");
        vendor.setStatus("DELETED");
        vendorDao.update(vendor);
    }

    public VendorResponse restore(Long id) {
        Vendor vendor = vendorDao.findById(id);
        vendor.setLifecycleStatus("ACTIVE");
        vendor.setStatus("ACTIVE");
        vendorDao.update(vendor);
        return mapper.toResponse(vendor);
    }

    public VendorResponse approve(Long id) {
        Vendor vendor = vendorDao.findById(id);
        vendor.setApprovalStatus("APPROVED");
        vendor.setOnboardingStatus("APPROVED");
        vendor.setLifecycleStatus("ACTIVE");
        vendor.setStatus("ACTIVE");
        vendor.setApprovedAt(LocalDateTime.now());
        vendorDao.update(vendor);
        return mapper.toResponse(vendor);
    }

    public VendorResponse reject(Long id, String reason) {
        Vendor vendor = vendorDao.findById(id);
        vendor.setApprovalStatus("REJECTED");
        vendor.setOnboardingStatus("REJECTED");
        vendor.setRejectionReason(reason);
        vendorDao.update(vendor);
        return mapper.toResponse(vendor);
    }

    public VendorResponse suspend(Long id, String reason) {
        Vendor vendor = vendorDao.findById(id);
        vendor.setLifecycleStatus("SUSPENDED");
        vendor.setStatus("SUSPENDED");
        vendor.setSuspensionReason(reason);
        vendorDao.update(vendor);
        return mapper.toResponse(vendor);
    }

    private boolean matches(Vendor vendor, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) {
            return true;
        }
        return filters.entrySet().stream().allMatch(entry -> switch (entry.getKey()) {
            case "approvalStatus" -> entry.getValue().equalsIgnoreCase(vendor.getApprovalStatus());
            case "lifecycleStatus" -> entry.getValue().equalsIgnoreCase(vendor.getLifecycleStatus());
            default -> true;
        });
    }
}
