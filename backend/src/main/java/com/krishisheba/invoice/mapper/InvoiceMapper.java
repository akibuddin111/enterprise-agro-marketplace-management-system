package com.krishisheba.invoice.mapper;

import java.math.BigDecimal;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.invoice.dao.InvoiceDao;
import com.krishisheba.invoice.dto.InvoiceItemRequest;
import com.krishisheba.invoice.dto.InvoiceItemResponse;
import com.krishisheba.invoice.dto.InvoiceRequest;
import com.krishisheba.invoice.dto.InvoiceResponse;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.invoice.entity.InvoiceItem;
import com.krishisheba.order.entity.Order;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;

@Component
public class InvoiceMapper {

    private final InvoiceDao invoiceDao;

    public InvoiceMapper(InvoiceDao invoiceDao) {
        this.invoiceDao = invoiceDao;
    }

    public Invoice toInvoice(InvoiceRequest request, Order order, Company company) {
        Invoice invoice = new Invoice();
        updateInvoice(invoice, request, order, company);
        return invoice;
    }

    public void updateInvoice(Invoice invoice, InvoiceRequest request, Order order, Company company) {
        invoice.setInvoiceCode(valueOrCurrent(request.invoiceCode(), invoice.getInvoiceCode()));
        invoice.setOrder(order);
        invoice.setCompany(company);
        invoice.setLifecycleStatus(valueOrDefault(request.lifecycleStatus(), invoice.getLifecycleStatus(), "DRAFT"));
        invoice.setFinancialStatus(valueOrDefault(request.financialStatus(), invoice.getFinancialStatus(), "UNPAID"));
        invoice.setInvoiceDate(request.invoiceDate());
        invoice.setDueDate(request.dueDate());
        invoice.setSubtotal(zeroIfNull(request.subtotal()));
        invoice.setTaxTotal(zeroIfNull(request.taxTotal()));
        invoice.setDiscountTotal(zeroIfNull(request.discountTotal()));
        invoice.setGrandTotal(zeroIfNull(request.grandTotal()));
        invoice.setPaidTotal(zeroIfNull(request.paidTotal()));
        invoice.setDueTotal(zeroIfNull(request.dueTotal()));
    }

    public InvoiceResponse toResponse(Invoice invoice) {
        return toResponse(invoice, java.util.Collections.emptyList());
    }

    public InvoiceResponse toDetailedResponse(Invoice invoice) {
        var items = invoiceDao.findInvoiceItems(invoice.getId()).stream()
                .map(this::toResponse)
                .toList();
        return toResponse(invoice, items);
    }

    private InvoiceResponse toResponse(Invoice invoice, java.util.List<InvoiceItemResponse> items) {
        return new InvoiceResponse(
                invoice.getId(),
                invoice.getInvoiceCode(),
                invoice.getOrder() == null ? null : invoice.getOrder().getId(),
                invoice.getOrder() == null ? null : invoice.getOrder().getOrderCode(),
                invoice.getCompany() == null ? null : invoice.getCompany().getId(),
                invoice.getCompany() == null ? null : invoice.getCompany().getCompanyName(),
                invoice.getLifecycleStatus(),
                invoice.getFinancialStatus(),
                invoice.getInvoiceDate(),
                invoice.getDueDate(),
                invoice.getSubtotal(),
                invoice.getTaxTotal(),
                invoice.getDiscountTotal(),
                invoice.getGrandTotal(),
                invoice.getPaidTotal(),
                invoice.getDueTotal(),
                invoice.getCreatedAt(),
                invoice.getUpdatedAt(),
                items);
    }

    public InvoiceItem toInvoiceItem(InvoiceItemRequest request, Invoice invoice, Product product, ProductVariant variant) {
        InvoiceItem item = new InvoiceItem();
        updateInvoiceItem(item, request, invoice, product, variant);
        return item;
    }

    public void updateInvoiceItem(InvoiceItem item, InvoiceItemRequest request, Invoice invoice, Product product, ProductVariant variant) {
        item.setInvoice(invoice);
        item.setProduct(product);
        item.setVariant(variant);
        item.setQuantity(request.quantity() == null ? item.getQuantity() : request.quantity());
        item.setUnitPrice(request.unitPrice());
        item.setTaxAmount(BigDecimal.ZERO);
        item.setDiscountAmount(BigDecimal.ZERO);
        if (request.totalPrice() != null) {
            item.setLineTotal(request.totalPrice());
        } else if (request.unitPrice() != null && request.quantity() != null) {
            item.setLineTotal(request.unitPrice().multiply(BigDecimal.valueOf(request.quantity())));
        }
    }

    public InvoiceItemResponse toResponse(InvoiceItem item) {
        return new InvoiceItemResponse(
                item.getId(),
                item.getInvoice() == null ? null : item.getInvoice().getId(),
                item.getProduct() == null ? null : item.getProduct().getName(),
                item.getVariant() == null ? null : item.getVariant().getId(),
                item.getVariant() == null ? null : item.getVariant().getVariantCode(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getLineTotal(),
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

    private BigDecimal zeroIfNull(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }
}
