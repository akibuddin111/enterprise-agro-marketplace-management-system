package com.krishisheba.payment.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record PaymentResponse(
        Long id,
        String paymentCode,
        Long invoiceId,
        String invoiceCode,
        Long companyId,
        String companyName,
        Long vendorId,
        String vendorName,
        Long paymentMethodId,
        String paymentMethodName,
        BigDecimal amount,
        LocalDate paymentDate,
        String referenceNumber,
        String verificationStatus,
        String status,
        String notes,
        String verifiedBy,
        LocalDateTime verifiedAt,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
