package com.krishisheba.shipment.dto;

import java.time.LocalDateTime;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ShipmentTrackingRequest(
        Long id,
        String oldStatus,
        @NotBlank String newStatus,
        @NotBlank String remarks,
        @NotBlank String changedBy,
        @NotNull LocalDateTime changedAt) {
}
