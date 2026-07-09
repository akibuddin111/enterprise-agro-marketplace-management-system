package com.krishisheba.shipment.mapper;

import java.util.List;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.inventory.entity.Warehouse;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.shipment.dto.ShipmentItemRequest;
import com.krishisheba.shipment.dto.ShipmentItemResponse;
import com.krishisheba.shipment.dto.ShipmentRequest;
import com.krishisheba.shipment.dto.ShipmentResponse;
import com.krishisheba.shipment.dto.ShipmentTrackingRequest;
import com.krishisheba.shipment.dto.ShipmentTrackingResponse;
import com.krishisheba.shipment.entity.Shipment;
import com.krishisheba.shipment.entity.ShipmentItem;
import com.krishisheba.shipment.entity.ShipmentStatusHistory;
import com.krishisheba.vendor.entity.Vendor;

@Component
public class ShipmentMapper {

    public Shipment toShipment(ShipmentRequest request, Order order, Vendor vendor, Warehouse warehouse, Company company) {
        Shipment shipment = new Shipment();
        updateShipment(shipment, request, order, vendor, warehouse, company);
        return shipment;
    }

    public void updateShipment(Shipment shipment, ShipmentRequest request, Order order, Vendor vendor, Warehouse warehouse, Company company) {
        shipment.setShipmentCode(valueOrCurrent(request.shipmentCode(), shipment.getShipmentCode()));
        shipment.setOrder(order);
        shipment.setVendor(vendor);
        shipment.setWarehouse(warehouse);
        shipment.setCompany(company);
        shipment.setShippingAddressLabel(request.shippingAddressLabel());
        shipment.setShipmentStatus(valueOrDefault(request.shipmentStatus(), shipment.getShipmentStatus(), "PENDING"));
        shipment.setCourierName(request.courierName());
        shipment.setTrackingNumber(request.trackingNumber());
        shipment.setDispatchDate(request.dispatchDate());
        shipment.setEstimatedDeliveryDate(request.estimatedDeliveryDate());
        shipment.setDeliveredDate(request.deliveredDate());
        shipment.setNotes(request.notes());
    }

    public ShipmentItem toShipmentItem(Shipment shipment, ShipmentItemRequest request, OrderItem orderItem, ProductVariant productVariant) {
        ShipmentItem item = new ShipmentItem();
        item.setShipment(shipment);
        item.setOrderItem(orderItem);
        item.setProductVariant(productVariant);
        item.setProductVariantName(resolveProductVariantName(request, orderItem, productVariant));
        item.setQuantity(request.quantity());
        return item;
    }

    public ShipmentStatusHistory toShipmentTracking(Shipment shipment, ShipmentTrackingRequest request) {
        ShipmentStatusHistory history = new ShipmentStatusHistory();
        history.setShipment(shipment);
        history.setOldStatus(request.oldStatus());
        history.setNewStatus(request.newStatus());
        history.setRemarks(request.remarks());
        history.setChangedBy(request.changedBy());
        history.setChangedAt(request.changedAt());
        return history;
    }

    public ShipmentResponse toResponse(Shipment shipment, List<ShipmentItem> items, List<ShipmentStatusHistory> trackingHistory) {
        return new ShipmentResponse(
                shipment.getId(),
                shipment.getShipmentCode(),
                shipment.getOrder() == null ? null : shipment.getOrder().getId(),
                shipment.getOrder() == null ? null : shipment.getOrder().getOrderCode(),
                shipment.getVendor() == null ? null : shipment.getVendor().getId(),
                shipment.getVendor() == null ? null : shipment.getVendor().getVendorName(),
                shipment.getWarehouse() == null ? null : shipment.getWarehouse().getId(),
                shipment.getWarehouse() == null ? null : shipment.getWarehouse().getWarehouseName(),
                shipment.getCompany() == null ? null : shipment.getCompany().getId(),
                shipment.getCompany() == null ? null : shipment.getCompany().getCompanyName(),
                shipment.getShippingAddressLabel(),
                shipment.getShipmentStatus(),
                shipment.getCourierName(),
                shipment.getTrackingNumber(),
                shipment.getDispatchDate(),
                shipment.getEstimatedDeliveryDate(),
                shipment.getDeliveredDate(),
                shipment.getNotes(),
                items.stream().map(this::toResponse).toList(),
                trackingHistory.stream().map(this::toResponse).toList(),
                shipment.getCreatedAt(),
                shipment.getUpdatedAt());
    }

    public ShipmentItemResponse toResponse(ShipmentItem item) {
        return new ShipmentItemResponse(
                item.getId(),
                item.getOrderItem() == null ? null : item.getOrderItem().getId(),
                item.getProductVariant() == null ? null : item.getProductVariant().getId(),
                item.getProductVariantName(),
                item.getQuantity());
    }

    public ShipmentTrackingResponse toResponse(ShipmentStatusHistory history) {
        return new ShipmentTrackingResponse(
                history.getId(),
                history.getOldStatus(),
                history.getNewStatus(),
                history.getRemarks(),
                history.getChangedBy(),
                history.getChangedAt());
    }

    private String resolveProductVariantName(ShipmentItemRequest request, OrderItem orderItem, ProductVariant productVariant) {
        if (request.productVariantName() != null && !request.productVariantName().isBlank()) {
            return request.productVariantName();
        }
        if (productVariant != null && productVariant.getVariantName() != null && !productVariant.getVariantName().isBlank()) {
            return productVariant.getVariantName();
        }
        if (productVariant != null && productVariant.getVariantCode() != null && !productVariant.getVariantCode().isBlank()) {
            return productVariant.getVariantCode();
        }
        if (orderItem != null && orderItem.getVariant() != null) {
            String variantName = orderItem.getVariant().getVariantName();
            if (variantName != null && !variantName.isBlank()) {
                return variantName;
            }
            return orderItem.getVariant().getVariantCode();
        }
        return null;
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
