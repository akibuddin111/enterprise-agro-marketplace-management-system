package com.krishisheba.common.enums;

/**
 * Order lifecycle status with transition validation.
 * Represents the state of an order through its lifecycle.
 */
public enum OrderStatus {
    DRAFT,
    PENDING,
    CONFIRMED,
    PROCESSING,
    SHIPPED,
    DELIVERED,
    CANCELLED,
    RETURNED;

    /**
     * Validates if a transition to the new status is allowed.
     *
     * @param newStatus the target status
     * @return true if transition is valid, false otherwise
     */
    public boolean canTransitionTo(OrderStatus newStatus) {
        return switch (this) {
            case DRAFT -> newStatus == PENDING || newStatus == CANCELLED;
            case PENDING -> newStatus == CONFIRMED || newStatus == CANCELLED;
            case CONFIRMED -> newStatus == PROCESSING || newStatus == CANCELLED;
            case PROCESSING -> newStatus == SHIPPED || newStatus == CANCELLED;
            case SHIPPED -> newStatus == DELIVERED || newStatus == RETURNED;
            case DELIVERED -> newStatus == RETURNED;
            case CANCELLED, RETURNED -> false; // Terminal states
        };
    }

    /**
     * Checks if this is a terminal state (no further transitions possible).
     *
     * @return true if terminal, false otherwise
     */
    public boolean isTerminal() {
        return this == CANCELLED || this == RETURNED || this == DELIVERED;
    }

    /**
     * Checks if the order can be cancelled from this state.
     *
     * @return true if cancellation is possible, false otherwise
     */
    public boolean canCancel() {
        return this != DELIVERED && this != CANCELLED && this != RETURNED;
    }

    /**
     * Gets a user-friendly display name for the status.
     *
     * @return display name
     */
    public String getDisplayName() {
        return switch (this) {
            case DRAFT -> "Draft";
            case PENDING -> "Pending";
            case CONFIRMED -> "Confirmed";
            case PROCESSING -> "Processing";
            case SHIPPED -> "Shipped";
            case DELIVERED -> "Delivered";
            case CANCELLED -> "Cancelled";
            case RETURNED -> "Returned";
        };
    }
}
