package com.krishisheba.shipment.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;

public record ShipmentRequest(
        @NotBlank String shipmentCode,
        Long orderId,
        String orderCode,
        Long vendorId,
        String vendorName,
        Long warehouseId,
        String warehouseName,
        Long companyId,
        String companyName,
        String shippingAddressLabel,
        String shipmentStatus,
        String courierName,
        String trackingNumber,
        LocalDate dispatchDate,
        LocalDate estimatedDeliveryDate,
        LocalDate deliveredDate,
        String notes,
        @Valid List<ShipmentItemRequest> items,
        @Valid List<ShipmentTrackingRequest> trackingHistory) {
}
