package com.krishisheba.quotation.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.quotation.dto.QuotationItemRequest;
import com.krishisheba.quotation.dto.QuotationItemResponse;
import com.krishisheba.quotation.dto.QuotationRequest;
import com.krishisheba.quotation.dto.QuotationResponse;
import com.krishisheba.quotation.entity.Quotation;
import com.krishisheba.quotation.entity.QuotationItem;

@Component
public class QuotationMapper {

    public Quotation toQuotation(QuotationRequest request, Company company) {
        Quotation quotation = new Quotation();
        updateQuotation(quotation, request, company);
        return quotation;
    }

    public void updateQuotation(Quotation quotation, QuotationRequest request, Company company) {
        quotation.setQuotationCode(valueOrCurrent(request.quotationCode(), quotation.getQuotationCode()));
        quotation.setCompany(company);
        quotation.setWorkflowStatus(valueOrDefault(request.workflowStatus(), quotation.getWorkflowStatus(), "DRAFT"));
        quotation.setLifecycleStatus(valueOrDefault(request.lifecycleStatus(), quotation.getLifecycleStatus(), "OPEN"));
        quotation.setValidUntil(request.validUntil());
    }

    public QuotationResponse toResponse(Quotation quotation) {
        return new QuotationResponse(
                quotation.getId(),
                quotation.getQuotationCode(),
                quotation.getCompany() == null ? null : quotation.getCompany().getId(),
                quotation.getCompany() == null ? null : quotation.getCompany().getCompanyName(),
                quotation.getWorkflowStatus(),
                quotation.getLifecycleStatus(),
                quotation.getValidUntil(),
                quotation.getCreatedAt(),
                quotation.getUpdatedAt());
    }

    public QuotationItem toQuotationItem(QuotationItemRequest request, Quotation quotation, ProductVariant variant) {
        QuotationItem item = new QuotationItem();
        updateQuotationItem(item, request, quotation, variant);
        return item;
    }

    public void updateQuotationItem(QuotationItem item, QuotationItemRequest request, Quotation quotation, ProductVariant variant) {
        item.setQuotation(quotation);
        item.setVariant(variant);
        item.setRequestedQuantity(request.requestedQuantity() == null ? item.getRequestedQuantity() : request.requestedQuantity());
        item.setQuotedPrice(request.quotedPrice());
        item.setApprovedQuantity(request.approvedQuantity());
    }

    public QuotationItemResponse toResponse(QuotationItem item) {
        return new QuotationItemResponse(
                item.getId(),
                item.getQuotation() == null ? null : item.getQuotation().getId(),
                item.getVariant() == null ? null : item.getVariant().getId(),
                item.getVariant() == null ? null : item.getVariant().getVariantCode(),
                item.getRequestedQuantity(),
                item.getQuotedPrice(),
                item.getApprovedQuantity(),
                item.getCreatedAt(),
                item.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String current, String fallback) {
        if (value != null && !value.isBlank()) {
            return value;
        }
        if (current != null && !current.isBlank()) {
            return current;
        }
        return fallback;
    }
}
