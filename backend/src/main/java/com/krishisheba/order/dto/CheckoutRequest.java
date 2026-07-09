package com.krishisheba.order.dto;

import java.time.LocalDate;
import java.util.Optional;

/**
 * Request DTO for cart checkout operation.
 * Contains all information needed to convert a cart into an order.
 */
public record CheckoutRequest(
    Long shippingAddressId,
    Long warehouseId,
    String notes,
    LocalDate requestedDeliveryDate,
    String customerReference
) {
    public CheckoutRequest {
        // Validate required fields
        if (shippingAddressId == null) {
            throw new IllegalArgumentException("shippingAddressId is required");
        }
        if (warehouseId == null) {
            throw new IllegalArgumentException("warehouseId is required");
        }
    }

    /**
     * Creates a checkout request with only required fields.
     */
    public static CheckoutRequest of(Long shippingAddressId, Long warehouseId) {
        return new CheckoutRequest(shippingAddressId, warehouseId, null, null, null);
    }

    /**
     * Creates a checkout request with required fields and notes.
     */
    public static CheckoutRequest of(Long shippingAddressId, Long warehouseId, String notes) {
        return new CheckoutRequest(shippingAddressId, warehouseId, notes, null, null);
    }

    /**
     * Checks if a specific delivery date was requested.
     */
    public boolean hasRequestedDeliveryDate() {
        return requestedDeliveryDate != null;
    }

    /**
     * Checks if a customer reference was provided.
     */
    public boolean hasCustomerReference() {
        return customerReference != null && !customerReference.isBlank();
    }

    /**
     * Gets the notes as an Optional.
     */
    public Optional<String> getNotesOptional() {
        return Optional.ofNullable(notes);
    }
}
