package com.krishisheba.order.dto;

import java.time.LocalDateTime;

public record OrderStatusHistoryResponse(
    Long id,
    Long orderId,
    String orderCode,
    String statusType,
    String oldStatus,
    String newStatus,
    String changedBy,
    LocalDateTime changedAt,
    String remarks,
    String ipAddress
) {
    public static OrderStatusHistoryResponse of(
        com.krishisheba.order.entity.OrderStatusHistory history,
        String orderCode
    ) {
        return new OrderStatusHistoryResponse(
            history.getId(),
            history.getOrder().getId(),
            orderCode,
            history.getStatusType(),
            history.getOldStatus(),
            history.getNewStatus(),
            history.getChangedBy(),
            history.getChangedAt(),
            history.getRemarks(),
            history.getIpAddress()
        );
    }
}
