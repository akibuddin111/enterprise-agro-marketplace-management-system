package com.krishisheba.order.mapper;

import java.math.BigDecimal;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.order.dto.OrderItemRequest;
import com.krishisheba.order.dto.OrderItemResponse;
import com.krishisheba.order.dto.OrderRequest;
import com.krishisheba.order.dto.OrderResponse;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.quotation.entity.Quotation;

@Component
public class OrderMapper {

    public Order toOrder(OrderRequest request, Company company, Quotation quotation) {
        Order order = new Order();
        updateOrder(order, request, company, quotation);
        return order;
    }

    public void updateOrder(Order order, OrderRequest request, Company company, Quotation quotation) {
        order.setOrderCode(valueOrCurrent(request.orderCode(), order.getOrderCode()));
        order.setCompany(company);
        order.setQuotation(quotation);
        order.setApprovalStatus(valueOrDefault(request.approvalStatus(), order.getApprovalStatus(), "PENDING"));
        order.setLifecycleStatus(valueOrDefault(request.lifecycleStatus(), order.getLifecycleStatus(), "DRAFT"));
        order.setFinancialStatus(valueOrDefault(request.financialStatus(), order.getFinancialStatus(), "UNPAID"));
        order.setShipmentStatus(valueOrDefault(request.shipmentStatus(), order.getShipmentStatus(), "PENDING"));
        order.setOrderDate(request.orderDate());
        order.setNotes(request.notes());
        order.setSubtotal(valueOrZero(request.subtotal(), order.getSubtotal()));
        order.setTaxTotal(valueOrZero(request.taxTotal(), order.getTaxTotal()));
        order.setDiscountTotal(valueOrZero(request.discountTotal(), order.getDiscountTotal()));
        order.setGrandTotal(valueOrZero(request.grandTotal(), order.getGrandTotal()));
    }

    public OrderResponse toResponse(Order order) {
        return new OrderResponse(
                order.getId(),
                order.getOrderCode(),
                order.getCompany() == null ? null : order.getCompany().getId(),
                order.getCompany() == null ? null : order.getCompany().getCompanyName(),
                order.getQuotation() == null ? null : order.getQuotation().getId(),
                order.getQuotation() == null ? null : order.getQuotation().getQuotationCode(),
                order.getApprovalStatus(),
                order.getLifecycleStatus(),
                order.getFinancialStatus(),
                order.getShipmentStatus(),
                order.getOrderDate(),
                order.getNotes(),
                order.getSubtotal(),
                order.getTaxTotal(),
                order.getDiscountTotal(),
                order.getGrandTotal(),
                order.getCreatedAt(),
                order.getUpdatedAt());
    }

    public OrderItem toOrderItem(OrderItemRequest request, Order order, Product product, ProductVariant variant) {
        OrderItem item = new OrderItem();
        updateOrderItem(item, request, order, product, variant);
        return item;
    }

    public void updateOrderItem(OrderItem item, OrderItemRequest request, Order order, Product product, ProductVariant variant) {
        item.setOrder(order);
        item.setProduct(product);
        item.setVariant(variant);
        item.setQuantity(request.quantity() == null ? item.getQuantity() : request.quantity());
        item.setUnitPrice(request.unitPrice());
        item.setDiscountAmount(BigDecimal.ZERO);
        item.setTaxAmount(BigDecimal.ZERO);
        if (request.totalPrice() != null) {
            item.setLineTotal(request.totalPrice());
        } else if (request.unitPrice() != null && request.quantity() != null) {
            item.setLineTotal(request.unitPrice().multiply(BigDecimal.valueOf(request.quantity())));
        }
    }

    public OrderItemResponse toResponse(OrderItem item) {
        return new OrderItemResponse(
                item.getId(),
                item.getOrder() == null ? null : item.getOrder().getId(),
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

    private BigDecimal valueOrZero(BigDecimal value, BigDecimal current) {
        if (value != null) {
            return value;
        }
        return current != null ? current : BigDecimal.ZERO;
    }
}
