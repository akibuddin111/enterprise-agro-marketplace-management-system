package com.krishisheba.payment.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record PaymentRequest(
        @NotBlank String paymentCode,
        Long invoiceId,
        String invoiceCode,
        Long companyId,
        String companyName,
        Long vendorId,
        String vendorName,
        Long paymentMethodId,
        String paymentMethodName,
        @NotNull @DecimalMin("0.0") BigDecimal amount,
        LocalDate paymentDate,
        String referenceNumber,
        String verificationStatus,
        String status,
        String notes,
        String verifiedBy,
        LocalDateTime verifiedAt) {
}
