package com.krishisheba.shipment.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record ShipmentResponse(
        Long id,
        String shipmentCode,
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
        List<ShipmentItemResponse> items,
        List<ShipmentTrackingResponse> trackingHistory,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
