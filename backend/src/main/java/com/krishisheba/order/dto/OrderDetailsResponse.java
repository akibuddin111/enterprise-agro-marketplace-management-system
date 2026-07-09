package com.krishisheba.order.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Comprehensive order details response.
 * Contains all information needed for the Order Details page.
 */
public record OrderDetailsResponse(
    // Order Information
    OrderInfo order,

    // Invoice Information
    InvoiceDetails invoice,

    // Shipment Information
    ShipmentDetails shipment,

    // Inventory Transactions
    List<InventoryTransactionSummary> inventoryTransactions,

    // Status History
    List<OrderStatusHistoryItem> statusHistory
) {
    /**
     * Order basic information.
     */
    public record OrderInfo(
        Long id,
        String orderCode,
        String lifecycleStatus,
        String approvalStatus,
        String financialStatus,
        String shipmentStatus,
        LocalDate orderDate,
        BigDecimal subtotal,
        BigDecimal taxTotal,
        BigDecimal discountTotal,
        BigDecimal grandTotal,
        String notes,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        CompanyInfo company
    ) {}

    /**
     * Company information.
     */
    public record CompanyInfo(
        Long id,
        String companyName,
        String companyCode
    ) {}

    /**
     * Invoice details.
     */
    public record InvoiceDetails(
        Long id,
        String invoiceCode,
        String lifecycleStatus,
        String financialStatus,
        LocalDate invoiceDate,
        LocalDate dueDate,
        BigDecimal subtotal,
        BigDecimal taxTotal,
        BigDecimal discountTotal,
        BigDecimal grandTotal,
        BigDecimal paidTotal,
        BigDecimal dueTotal,
        LocalDateTime createdAt,
        List<InvoiceItemSummary> items
    ) {}

    /**
     * Invoice item summary.
     */
    public record InvoiceItemSummary(
        Long id,
        String productName,
        String variantCode,
        Integer quantity,
        BigDecimal unitPrice,
        BigDecimal lineTotal
    ) {}

    /**
     * Shipment details.
     */
    public record ShipmentDetails(
        Long id,
        String shipmentCode,
        String shipmentStatus,
        String courierName,
        String trackingNumber,
        LocalDate dispatchDate,
        LocalDate estimatedDeliveryDate,
        LocalDate deliveredDate,
        String notes,
        LocalDateTime createdAt,
        List<ShipmentItemSummary> items,
        List<ShipmentStatusHistoryItem> trackingHistory
    ) {}

    /**
     * Shipment item summary.
     */
    public record ShipmentItemSummary(
        Long id,
        String productVariantName,
        String variantCode,
        Integer quantity
    ) {}

    /**
     * Shipment status history item.
     */
    public record ShipmentStatusHistoryItem(
        Long id,
        String oldStatus,
        String newStatus,
        String remarks,
        String changedBy,
        LocalDateTime changedAt
    ) {}

    /**
     * Inventory transaction summary.
     */
    public record InventoryTransactionSummary(
        Long id,
        String transactionCode,
        String transactionType,
        String variantCode,
        Integer quantityChange,
        String warehouseName,
        String referenceType,
        String referenceId,
        LocalDateTime createdAt
    ) {}

    /**
     * Order status history item.
     */
    public record OrderStatusHistoryItem(
        Long id,
        String statusType,
        String oldStatus,
        String newStatus,
        String changedBy,
        LocalDateTime changedAt,
        String remarks
    ) {}
}
