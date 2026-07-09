package com.krishisheba.quotation.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.quotation.dao.QuotationDao;
import com.krishisheba.quotation.dto.QuotationItemRequest;
import com.krishisheba.quotation.dto.QuotationItemResponse;
import com.krishisheba.quotation.dto.QuotationRequest;
import com.krishisheba.quotation.dto.QuotationResponse;
import com.krishisheba.quotation.entity.Quotation;
import com.krishisheba.quotation.entity.QuotationItem;
import com.krishisheba.quotation.mapper.QuotationMapper;

@Service
public class QuotationService {

    private final QuotationDao quotationDao;
    private final CompanyDao companyDao;
    private final ProductDao productDao;
    private final QuotationMapper mapper;

    public QuotationService(QuotationDao quotationDao, CompanyDao companyDao, ProductDao productDao, QuotationMapper mapper) {
        this.quotationDao = quotationDao;
        this.companyDao = companyDao;
        this.productDao = productDao;
        this.mapper = mapper;
    }

    public List<QuotationResponse> getQuotations() {
        return quotationDao.findQuotations().stream().map(mapper::toResponse).toList();
    }

    public QuotationResponse getQuotation(Long id) {
        return mapper.toResponse(quotationDao.findQuotation(id));
    }

    public QuotationResponse createQuotation(QuotationRequest request) {
        Quotation quotation = mapper.toQuotation(request, company(request.companyId()));
        return mapper.toResponse(quotationDao.save(quotation));
    }

    public QuotationResponse updateQuotation(Long id, QuotationRequest request) {
        Quotation quotation = quotationDao.findQuotation(id);
        Company company = request.companyId() == null ? quotation.getCompany() : company(request.companyId());
        mapper.updateQuotation(quotation, request, company);
        quotationDao.update(quotation);
        return mapper.toResponse(quotation);
    }

    public void deleteQuotation(Long id) {
        quotationDao.deleteQuotationItemsByQuotationId(id);
        quotationDao.delete(quotationDao.findQuotation(id));
    }

    public List<QuotationItemResponse> getQuotationItems(Long quotationId) {
        return quotationDao.findQuotationItems(quotationId).stream().map(mapper::toResponse).toList();
    }

    public QuotationItemResponse getQuotationItem(Long id) {
        return mapper.toResponse(quotationDao.findQuotationItem(id));
    }

    public QuotationItemResponse createQuotationItem(QuotationItemRequest request) {
        QuotationItem item = mapper.toQuotationItem(request, quotation(request.quotationId()), variant(request.variantId()));
        return mapper.toResponse(quotationDao.save(item));
    }

    public QuotationItemResponse updateQuotationItem(Long id, QuotationItemRequest request) {
        QuotationItem item = quotationDao.findQuotationItem(id);
        Quotation quotation = request.quotationId() == null ? item.getQuotation() : quotation(request.quotationId());
        ProductVariant variant = request.variantId() == null ? item.getVariant() : variant(request.variantId());
        mapper.updateQuotationItem(item, request, quotation, variant);
        quotationDao.update(item);
        return mapper.toResponse(item);
    }

    public void deleteQuotationItem(Long id) {
        quotationDao.delete(quotationDao.findQuotationItem(id));
    }

    private Company company(Long id) {
        return id == null ? null : companyDao.findById(id);
    }

    private Quotation quotation(Long id) {
        return id == null ? null : quotationDao.findQuotation(id);
    }

    private ProductVariant variant(Long id) {
        return id == null ? null : productDao.findVariant(id);
    }
}
