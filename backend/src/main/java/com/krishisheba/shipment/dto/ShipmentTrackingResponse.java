package com.krishisheba.shipment.dto;

import java.time.LocalDateTime;

public record ShipmentTrackingResponse(
        Long id,
        String oldStatus,
        String newStatus,
        String remarks,
        String changedBy,
        LocalDateTime changedAt) {
}
