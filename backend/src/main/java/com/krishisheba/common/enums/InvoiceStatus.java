package com.krishisheba.common.enums;

/**
 * Invoice lifecycle status with transition validation.
 * Represents the financial state of an invoice.
 */
public enum InvoiceStatus {
    DRAFT,
    SENT,
    PAID,
    PARTIALLY_PAID,
    OVERDUE,
    CANCELLED,
    VOID;

    /**
     * Validates if a transition to the new status is allowed.
     *
     * @param newStatus the target status
     * @return true if transition is valid, false otherwise
     */
    public boolean canTransitionTo(InvoiceStatus newStatus) {
        return switch (this) {
            case DRAFT -> newStatus == SENT || newStatus == CANCELLED || newStatus == VOID;
            case SENT -> newStatus == PAID || newStatus == PARTIALLY_PAID || newStatus == OVERDUE || newStatus == CANCELLED;
            case PARTIALLY_PAID -> newStatus == PAID || newStatus == OVERDUE || newStatus == CANCELLED;
            case OVERDUE -> newStatus == PAID || newStatus == CANCELLED;
            case PAID -> false; // Terminal state
            case CANCELLED, VOID -> false; // Terminal states
        };
    }

    /**
     * Checks if this is a terminal state (no further transitions possible).
     *
     * @return true if terminal, false otherwise
     */
    public boolean isTerminal() {
        return this == PAID || this == CANCELLED || this == VOID;
    }

    /**
     * Checks if the invoice can be cancelled from this state.
     *
     * @return true if cancellation is possible, false otherwise
     */
    public boolean canCancel() {
        return this != PAID && this != CANCELLED && this != VOID;
    }

    /**
     * Gets a user-friendly display name for the status.
     *
     * @return display name
     */
    public String getDisplayName() {
        return switch (this) {
            case DRAFT -> "Draft";
            case SENT -> "Sent";
            case PAID -> "Paid";
            case PARTIALLY_PAID -> "Partially Paid";
            case OVERDUE -> "Overdue";
            case CANCELLED -> "Cancelled";
            case VOID -> "Void";
        };
    }
}
