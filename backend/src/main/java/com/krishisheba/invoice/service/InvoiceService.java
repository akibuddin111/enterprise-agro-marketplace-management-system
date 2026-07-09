package com.krishisheba.invoice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.invoice.dao.InvoiceDao;
import com.krishisheba.invoice.dto.InvoiceItemRequest;
import com.krishisheba.invoice.dto.InvoiceItemResponse;
import com.krishisheba.invoice.dto.InvoiceRequest;
import com.krishisheba.invoice.dto.InvoiceResponse;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.invoice.entity.InvoiceItem;
import com.krishisheba.invoice.mapper.InvoiceMapper;
import com.krishisheba.order.dao.OrderDao;
import com.krishisheba.order.entity.Order;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;

@Service
public class InvoiceService {

    private final InvoiceDao invoiceDao;
    private final OrderDao orderDao;
    private final CompanyDao companyDao;
    private final ProductDao productDao;
    private final InvoiceMapper mapper;

    public InvoiceService(InvoiceDao invoiceDao, OrderDao orderDao, CompanyDao companyDao, ProductDao productDao, InvoiceMapper mapper) {
        this.invoiceDao = invoiceDao;
        this.orderDao = orderDao;
        this.companyDao = companyDao;
        this.productDao = productDao;
        this.mapper = mapper;
    }

    public List<InvoiceResponse> getInvoices() {
        return invoiceDao.findInvoices().stream().map(mapper::toResponse).toList();
    }

    public InvoiceResponse getInvoice(Long id) {
        return mapper.toDetailedResponse(invoiceDao.findInvoice(id));
    }

    public InvoiceResponse createInvoice(InvoiceRequest request) {
        Order order = order(request.orderId());
        Company company = request.companyId() != null ? company(request.companyId()) : order == null ? null : order.getCompany();
        Invoice invoice = mapper.toInvoice(request, order, company);
        return mapper.toDetailedResponse(invoiceDao.save(invoice));
    }

    public InvoiceResponse updateInvoice(Long id, InvoiceRequest request) {
        Invoice invoice = invoiceDao.findInvoice(id);
        Order order = request.orderId() == null ? invoice.getOrder() : order(request.orderId());
        Company company = request.companyId() != null ? company(request.companyId()) : order == null ? invoice.getCompany() : order.getCompany();
        mapper.updateInvoice(invoice, request, order, company);
        invoiceDao.update(invoice);
        return mapper.toDetailedResponse(invoice);
    }

    public void deleteInvoice(Long id) {
        invoiceDao.deleteInvoiceItemsByInvoiceId(id);
        invoiceDao.delete(invoiceDao.findInvoice(id));
    }

    public List<InvoiceItemResponse> getInvoiceItems(Long invoiceId) {
        return invoiceDao.findInvoiceItems(invoiceId).stream().map(mapper::toResponse).toList();
    }

    public InvoiceItemResponse getInvoiceItem(Long id) {
        return mapper.toResponse(invoiceDao.findInvoiceItem(id));
    }

    public InvoiceItemResponse createInvoiceItem(InvoiceItemRequest request) {
        ProductVariant variant = variant(request.variantId());
        Product product = variant == null ? null : variant.getProduct();
        InvoiceItem item = mapper.toInvoiceItem(request, invoice(request.invoiceId()), product, variant);
        return mapper.toResponse(invoiceDao.save(item));
    }

    public InvoiceItemResponse updateInvoiceItem(Long id, InvoiceItemRequest request) {
        InvoiceItem item = invoiceDao.findInvoiceItem(id);
        Invoice invoice = request.invoiceId() == null ? item.getInvoice() : invoice(request.invoiceId());
        ProductVariant variant = request.variantId() == null ? item.getVariant() : variant(request.variantId());
        Product product = variant == null ? item.getProduct() : variant.getProduct();
        mapper.updateInvoiceItem(item, request, invoice, product, variant);
        invoiceDao.update(item);
        return mapper.toResponse(item);
    }

    public void deleteInvoiceItem(Long id) {
        invoiceDao.delete(invoiceDao.findInvoiceItem(id));
    }

    private Invoice invoice(Long id) { return id == null ? null : invoiceDao.findInvoice(id); }
    private Order order(Long id) { return id == null ? null : orderDao.findOrder(id); }
    private Company company(Long id) { return id == null ? null : companyDao.findById(id); }
    private ProductVariant variant(Long id) { return id == null ? null : productDao.findVariant(id); }
}
