package com.krishisheba.payment.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record PaymentAllocationRequest(
        @NotBlank String allocationCode,
        Long paymentId,
        String paymentCode,
        Long invoiceId,
        String invoiceCode,
        String companyName,
        @NotNull @DecimalMin("0.0") BigDecimal allocatedAmount,
        LocalDate allocationDate,
        String allocationStatus,
        String remarks) {
}
