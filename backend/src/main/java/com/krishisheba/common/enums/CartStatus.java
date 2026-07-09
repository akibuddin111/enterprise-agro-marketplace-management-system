package com.krishisheba.common.enums;

/**
 * Cart status with transition validation.
 * Represents the state of a shopping cart.
 */
public enum CartStatus {
    ACTIVE,
    CHECKOUT_IN_PROGRESS,
    CONVERTED,
    ABANDONED,
    EXPIRED;

    /**
     * Validates if a transition to the new status is allowed.
     *
     * @param newStatus the target status
     * @return true if transition is valid, false otherwise
     */
    public boolean canTransitionTo(CartStatus newStatus) {
        return switch (this) {
            case ACTIVE -> newStatus == CHECKOUT_IN_PROGRESS || newStatus == ABANDONED || newStatus == EXPIRED;
            case CHECKOUT_IN_PROGRESS -> newStatus == ACTIVE || newStatus == CONVERTED || newStatus == ABANDONED || newStatus == EXPIRED;
            case CONVERTED, ABANDONED, EXPIRED -> false; // Terminal states
        };
    }

    /**
     * Checks if this is a terminal state (no further transitions possible).
     *
     * @return true if terminal, false otherwise
     */
    public boolean isTerminal() {
        return this == CONVERTED || this == ABANDONED || this == EXPIRED;
    }

    /**
     * Checks if the cart is available for modifications.
     *
     * @return true if cart can be modified, false otherwise
     */
    public boolean isModifiable() {
        return this == ACTIVE;
    }

    /**
     * Checks if checkout can be initiated from this state.
     *
     * @return true if checkout can start, false otherwise
     */
    public boolean canStartCheckout() {
        return this == ACTIVE;
    }

    /**
     * Gets a user-friendly display name for the status.
     *
     * @return display name
     */
    public String getDisplayName() {
        return switch (this) {
            case ACTIVE -> "Active";
            case CHECKOUT_IN_PROGRESS -> "Checkout in Progress";
            case CONVERTED -> "Converted";
            case ABANDONED -> "Abandoned";
            case EXPIRED -> "Expired";
        };
    }
}
