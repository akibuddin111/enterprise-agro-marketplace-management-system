package com.krishisheba.cart.dto;

import java.math.BigDecimal;
import java.util.Optional;

/**
 * Cart totals calculation result.
 * Contains subtotal, tax, discounts, and grand total.
 */
public record CartTotals(
    BigDecimal subtotal,
    BigDecimal taxTotal,
    BigDecimal discountTotal,
    BigDecimal grandTotal,
    Integer totalItems,
    Integer totalQuantity
) {
    /**
     * Creates empty totals (zero values).
     */
    public static CartTotals empty() {
        return new CartTotals(
            BigDecimal.ZERO,
            BigDecimal.ZERO,
            BigDecimal.ZERO,
            BigDecimal.ZERO,
            0,
            0
        );
    }

    /**
     * Creates totals from calculated values.
     */
    public static CartTotals of(
        BigDecimal subtotal,
        BigDecimal taxTotal,
        BigDecimal discountTotal,
        BigDecimal grandTotal,
        Integer totalItems,
        Integer totalQuantity
    ) {
        return new CartTotals(
            subtotal,
            taxTotal,
            discountTotal,
            grandTotal,
            totalItems,
            totalQuantity
        );
    }

    /**
     * Checks if the cart has any items.
     */
    public boolean hasItems() {
        return totalItems != null && totalItems > 0;
    }

    /**
     * Checks if there are any discounts applied.
     */
    public boolean hasDiscount() {
        return discountTotal != null && discountTotal.compareTo(BigDecimal.ZERO) > 0;
    }

    /**
     * Checks if there is any tax applied.
     */
    public boolean hasTax() {
        return taxTotal != null && taxTotal.compareTo(BigDecimal.ZERO) > 0;
    }

    /**
     * Gets the effective discount percentage.
     */
    public Optional<BigDecimal> getDiscountPercentage() {
        if (!hasDiscount() || subtotal.compareTo(BigDecimal.ZERO) == 0) {
            return Optional.empty();
        }
        return Optional.of(
            discountTotal
                .divide(subtotal, 4, java.math.RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100))
        );
    }
}
