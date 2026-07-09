package com.krishisheba.cart.dto;

import java.math.BigDecimal;
import java.util.Optional;

/**
 * Validation result for a single cart item.
 * Contains availability, pricing, and validation status for the item.
 */
public record CartItemValidationResponse(
    Long cartItemId,
    String productName,
    String productCode,
    String variantName,
    Integer requestedQuantity,
    boolean available,
    Integer availableQuantity,
    BigDecimal currentPrice,
    BigDecimal cartPrice,
    boolean priceChanged,
    String message,
    boolean valid
) {
    /**
     * Creates a valid item response.
     */
    public static CartItemValidationResponse valid(
        Long cartItemId,
        String productName,
        String productCode,
        String variantName,
        Integer requestedQuantity,
        Integer availableQuantity,
        BigDecimal price
    ) {
        return new CartItemValidationResponse(
            cartItemId,
            productName,
            productCode,
            variantName,
            requestedQuantity,
            true,
            availableQuantity,
            price,
            price,
            false,
            "Item available",
            true
        );
    }

    /**
     * Creates a valid item response with price change warning.
     */
    public static CartItemValidationResponse validWithPriceChange(
        Long cartItemId,
        String productName,
        String productCode,
        String variantName,
        Integer requestedQuantity,
        Integer availableQuantity,
        BigDecimal currentPrice,
        BigDecimal cartPrice
    ) {
        return new CartItemValidationResponse(
            cartItemId,
            productName,
            productCode,
            variantName,
            requestedQuantity,
            true,
            availableQuantity,
            currentPrice,
            cartPrice,
            true,
            "Price has changed since added to cart",
            true
        );
    }

    /**
     * Creates an invalid item response (out of stock).
     */
    public static CartItemValidationResponse outOfStock(
        Long cartItemId,
        String productName,
        String productCode,
        String variantName,
        Integer requestedQuantity,
        Integer availableQuantity
    ) {
        return new CartItemValidationResponse(
            cartItemId,
            productName,
            productCode,
            variantName,
            requestedQuantity,
            false,
            availableQuantity,
            null,
            null,
            false,
            String.format("Insufficient stock. Requested: %d, Available: %d", requestedQuantity, availableQuantity),
            false
        );
    }

    /**
     * Creates an invalid item response (product not available).
     */
    public static CartItemValidationResponse notAvailable(
        Long cartItemId,
        String productName,
        String productCode,
        String variantName,
        Integer requestedQuantity,
        String reason
    ) {
        return new CartItemValidationResponse(
            cartItemId,
            productName,
            productCode,
            variantName,
            requestedQuantity,
            false,
            0,
            null,
            null,
            false,
            reason,
            false
        );
    }

    /**
     * Gets the price difference as a BigDecimal (positive if price increased, negative if decreased).
     */
    public Optional<BigDecimal> getPriceDifference() {
        if (!priceChanged || currentPrice == null || cartPrice == null) {
            return Optional.empty();
        }
        return Optional.of(currentPrice.subtract(cartPrice));
    }

    /**
     * Gets a short description of the item for display.
     */
    public String getDisplayName() {
        if (variantName != null && !variantName.isBlank()) {
            return productName + " - " + variantName;
        }
        return productName;
    }
}
