package com.krishisheba.order.dto;

import java.util.List;
import java.util.Optional;

/**
 * Response DTO for cart checkout operation.
 * Contains the created order along with any warnings or informational messages.
 */
public record CheckoutResponse(
    OrderResponse order,
    List<String> warnings,
    String message,
    boolean success
) {
    /**
     * Creates a successful checkout response.
     */
    public static CheckoutResponse success(OrderResponse order, List<String> warnings) {
        String message = warnings != null && !warnings.isEmpty()
            ? "Order created successfully with warnings"
            : "Order created successfully";
        return new CheckoutResponse(order, warnings, message, true);
    }

    /**
     * Creates a successful checkout response without warnings.
     */
    public static CheckoutResponse success(OrderResponse order) {
        return new CheckoutResponse(order, List.of(), "Order created successfully", true);
    }

    /**
     * Creates a failed checkout response.
     */
    public static CheckoutResponse failure(String message) {
        return new CheckoutResponse(null, List.of(), message, false);
    }

    /**
     * Gets warnings as an Optional (empty list if no warnings).
     */
    public Optional<List<String>> getWarnings() {
        return Optional.ofNullable(warnings);
    }

    /**
     * Checks if there are any warnings.
     */
    public boolean hasWarnings() {
        return warnings != null && !warnings.isEmpty();
    }
}
