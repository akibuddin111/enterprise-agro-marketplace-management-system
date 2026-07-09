package com.krishisheba.order.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record OrderResponse(
        Long id,
        String orderCode,
        Long companyId,
        String companyName,
        Long quotationId,
        String quotationCode,
        String approvalStatus,
        String lifecycleStatus,
        String financialStatus,
        String shipmentStatus,
        LocalDate orderDate,
        String notes,
        BigDecimal subtotal,
        BigDecimal taxTotal,
        BigDecimal discountTotal,
        BigDecimal grandTotal,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {
}
