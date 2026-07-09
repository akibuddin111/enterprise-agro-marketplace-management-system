package com.krishisheba.common.enums;

/**
 * Shipment lifecycle status with transition validation.
 * Represents the shipping state of an order.
 */
public enum ShipmentStatus {
    PENDING,
    READY_TO_PICK,
    PICKED,
    PACKED,
    DISPATCHED,
    IN_TRANSIT,
    OUT_FOR_DELIVERY,
    DELIVERED,
    RETURNED,
    CANCELLED,
    FAILED_DELIVERY;

    /**
     * Validates if a transition to the new status is allowed.
     *
     * @param newStatus the target status
     * @return true if transition is valid, false otherwise
     */
    public boolean canTransitionTo(ShipmentStatus newStatus) {
        return switch (this) {
            case PENDING -> newStatus == READY_TO_PICK || newStatus == CANCELLED;
            case READY_TO_PICK -> newStatus == PICKED || newStatus == CANCELLED;
            case PICKED -> newStatus == PACKED || newStatus == CANCELLED;
            case PACKED -> newStatus == DISPATCHED || newStatus == CANCELLED;
            case DISPATCHED -> newStatus == IN_TRANSIT || newStatus == CANCELLED;
            case IN_TRANSIT -> newStatus == OUT_FOR_DELIVERY || newStatus == DELIVERED || newStatus == FAILED_DELIVERY;
            case OUT_FOR_DELIVERY -> newStatus == DELIVERED || newStatus == FAILED_DELIVERY;
            case FAILED_DELIVERY -> newStatus == OUT_FOR_DELIVERY || newStatus == RETURNED;
            case DELIVERED -> newStatus == RETURNED;
            case RETURNED, CANCELLED -> false; // Terminal states
        };
    }

    /**
     * Checks if this is a terminal state (no further transitions possible).
     *
     * @return true if terminal, false otherwise
     */
    public boolean isTerminal() {
        return this == DELIVERED || this == RETURNED || this == CANCELLED;
    }

    /**
     * Checks if the shipment can be cancelled from this state.
     *
     * @return true if cancellation is possible, false otherwise
     */
    public boolean canCancel() {
        return this == PENDING || this == READY_TO_PICK || this == PICKED || this == PACKED;
    }

    /**
     * Gets a user-friendly display name for the status.
     *
     * @return display name
     */
    public String getDisplayName() {
        return switch (this) {
            case PENDING -> "Pending";
            case READY_TO_PICK -> "Ready to Pick";
            case PICKED -> "Picked";
            case PACKED -> "Packed";
            case DISPATCHED -> "Dispatched";
            case IN_TRANSIT -> "In Transit";
            case OUT_FOR_DELIVERY -> "Out for Delivery";
            case DELIVERED -> "Delivered";
            case RETURNED -> "Returned";
            case CANCELLED -> "Cancelled";
            case FAILED_DELIVERY -> "Failed Delivery";
        };
    }
}
