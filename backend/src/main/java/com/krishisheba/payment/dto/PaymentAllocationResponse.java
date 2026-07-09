package com.krishisheba.payment.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record PaymentAllocationResponse(
        Long id,
        String allocationCode,
        Long paymentId,
        String paymentCode,
        Long invoiceId,
        String invoiceCode,
        String companyName,
        BigDecimal allocatedAmount,
        LocalDate allocationDate,
        String allocationStatus,
        String remarks,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
