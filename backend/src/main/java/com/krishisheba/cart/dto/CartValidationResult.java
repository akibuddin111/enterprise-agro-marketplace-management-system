package com.krishisheba.cart.dto;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

/**
 * Result of cart validation operation.
 * Contains validation status, errors, warnings, and item-level validation details.
 */
public record CartValidationResult(
    boolean valid,
    List<String> errors,
    List<String> warnings,
    List<CartItemValidationResponse> items,
    CartTotals totals
) {
    /**
     * Creates a successful validation result without warnings.
     */
    public static CartValidationResult valid(List<CartItemValidationResponse> items, CartTotals totals) {
        return new CartValidationResult(true, List.of(), List.of(), items, totals);
    }

    /**
     * Creates a successful validation result with warnings.
     */
    public static CartValidationResult validWithWarnings(
        List<String> warnings,
        List<CartItemValidationResponse> items,
        CartTotals totals
    ) {
        return new CartValidationResult(true, List.of(), warnings, items, totals);
    }

    /**
     * Creates a failed validation result.
     */
    public static CartValidationResult invalid(
        List<String> errors,
        List<CartItemValidationResponse> items
    ) {
        return new CartValidationResult(false, errors, List.of(), items, null);
    }

    /**
     * Creates a failed validation result with warnings as well.
     */
    public static CartValidationResult invalidWithWarnings(
        List<String> errors,
        List<String> warnings,
        List<CartItemValidationResponse> items
    ) {
        return new CartValidationResult(false, errors, warnings, items, null);
    }

    /**
     * Checks if there are any errors.
     */
    public boolean hasErrors() {
        return errors != null && !errors.isEmpty();
    }

    /**
     * Checks if there are any warnings.
     */
    public boolean hasWarnings() {
        return warnings != null && !warnings.isEmpty();
    }

    /**
     * Gets errors as an Optional.
     */
    public Optional<List<String>> getErrorsOptional() {
        return Optional.ofNullable(errors);
    }

    /**
     * Gets warnings as an Optional.
     */
    public Optional<List<String>> getWarningsOptional() {
        return Optional.ofNullable(warnings);
    }

    /**
     * Gets a formatted error message string.
     */
    public String getErrorMessage() {
        if (!hasErrors()) {
            return "";
        }
        return String.join("; ", errors);
    }

    /**
     * Gets a formatted warning message string.
     */
    public String getWarningMessage() {
        if (!hasWarnings()) {
            return "";
        }
        return String.join("; ", warnings);
    }

    /**
     * Builder pattern for CartValidationResult.
     */
    public static class Builder {
        private boolean valid = true;
        private List<String> errors = new ArrayList<>();
        private List<String> warnings = new ArrayList<>();
        private List<CartItemValidationResponse> items = new ArrayList<>();
        private CartTotals totals;

        public Builder valid(boolean valid) {
            this.valid = valid;
            return this;
        }

        public Builder addError(String error) {
            this.errors.add(error);
            this.valid = false;
            return this;
        }

        public Builder addErrors(List<String> errors) {
            this.errors.addAll(errors);
            if (!errors.isEmpty()) {
                this.valid = false;
            }
            return this;
        }

        public Builder addWarning(String warning) {
            this.warnings.add(warning);
            return this;
        }

        public Builder addWarnings(List<String> warnings) {
            this.warnings.addAll(warnings);
            return this;
        }

        public Builder addItem(CartItemValidationResponse item) {
            this.items.add(item);
            return this;
        }

        public Builder items(List<CartItemValidationResponse> items) {
            this.items = new ArrayList<>(items);
            return this;
        }

        public Builder totals(CartTotals totals) {
            this.totals = totals;
            return this;
        }

        public CartValidationResult build() {
            // Ensure lists are immutable in the result
            return new CartValidationResult(
                valid,
                Collections.unmodifiableList(errors),
                Collections.unmodifiableList(warnings),
                Collections.unmodifiableList(items),
                totals
            );
        }
    }
}
