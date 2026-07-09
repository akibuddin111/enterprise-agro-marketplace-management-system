package com.krishisheba.order.dto;

import java.util.Optional;

/**
 * Request DTO for order cancellation operation.
 * Contains the reason for cancellation and optional details.
 */
public record CancellationRequest(
    String reason,
    String reasonCode,
    String initiatedBy,
    String details
) {
    public CancellationRequest {
        // Validate required fields
        if (reason == null || reason.isBlank()) {
            throw new IllegalArgumentException("reason is required and cannot be blank");
        }
    }

    /**
     * Creates a cancellation request with just the reason.
     */
    public static CancellationRequest of(String reason) {
        return new CancellationRequest(reason, null, null, null);
    }

    /**
     * Creates a cancellation request with reason and code.
     */
    public static CancellationRequest of(String reason, String reasonCode) {
        return new CancellationRequest(reason, reasonCode, null, null);
    }

    /**
     * Creates a cancellation request with all details.
     */
    public static CancellationRequest of(String reason, String reasonCode, String initiatedBy, String details) {
        return new CancellationRequest(reason, reasonCode, initiatedBy, details);
    }

    /**
     * Gets the reason code as an Optional.
     */
    public Optional<String> getReasonCode() {
        return Optional.ofNullable(reasonCode);
    }

    /**
     * Gets who initiated the cancellation as an Optional.
     */
    public Optional<String> getInitiatedBy() {
        return Optional.ofNullable(initiatedBy);
    }

    /**
     * Gets additional details as an Optional.
     */
    public Optional<String> getDetails() {
        return Optional.ofNullable(details);
    }

    /**
     * Standard cancellation reason codes.
     */
    public static class ReasonCodes {
        public static final String CUSTOMER_REQUEST = "CUSTOMER_REQUEST";
        public static final String OUT_OF_STOCK = "OUT_OF_STOCK";
        public static final String PAYMENT_FAILED = "PAYMENT_FAILED";
        public static final String PAYMENT_TIMEOUT = "PAYMENT_TIMEOUT";
        public static final String FRAUD_SUSPECTED = "FRAUD_SUSPECTED";
        public static final String BUSINESS_DECISION = "BUSINESS_DECISION";
        public static final String TECHNICAL_ERROR = "TECHNICAL_ERROR";
        public static final String DUPLICATE_ORDER = "DUPLICATE_ORDER";
        public static final String OTHER = "OTHER";
    }
}
