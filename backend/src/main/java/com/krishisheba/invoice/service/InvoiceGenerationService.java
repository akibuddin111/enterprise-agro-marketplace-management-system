package com.krishisheba.invoice.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishisheba.invoice.dao.InvoiceDao;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.invoice.entity.InvoiceItem;
import com.krishisheba.invoice.mapper.InvoiceMapper;
import com.krishisheba.order.dao.OrderDao;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;

@Service
public class InvoiceGenerationService {

    private final OrderDao orderDao;
    private final InvoiceDao invoiceDao;
    private final InvoiceMapper invoiceMapper;

    public InvoiceGenerationService(
            OrderDao orderDao,
            InvoiceDao invoiceDao,
            InvoiceMapper invoiceMapper) {
        this.orderDao = orderDao;
        this.invoiceDao = invoiceDao;
        this.invoiceMapper = invoiceMapper;
    }

    /**
     * Generate an invoice from an order
     * @param orderId the order ID
     * @return the generated invoice
     */
    @Transactional
    public Invoice generateFromOrder(Long orderId) {
        try {
            // Fetch the order with its items
            Order order = orderDao.findOrder(orderId);
            if (order == null) {
                throw new RuntimeException("Order not found with ID: " + orderId);
            }

            // Check if invoice already exists for this order
            Invoice existingInvoice = invoiceDao.findByOrderId(orderId);
            if (existingInvoice != null) {
                throw new RuntimeException("Invoice already exists for order: " + orderId);
            }

            // Get order items for invoice lines if available
            List<OrderItem> orderItems = orderDao.findOrderItems(orderId);
            if (orderItems == null || orderItems.isEmpty()) {
                orderItems = List.of();
                System.out.println("Warning: no order items found for order " + orderId + ". Generating invoice from order totals only.");
            }

            // Create invoice from order
            Invoice invoice = new Invoice();
            invoice.setInvoiceCode(generateInvoiceCode());
            invoice.setOrder(order);
            invoice.setCompany(order.getCompany());
            invoice.setInvoiceDate(LocalDate.now());
            invoice.setDueDate(calculateDueDate(LocalDate.now(), 30)); // 30 days credit terms

            // Copy financial details from order
            invoice.setSubtotal(order.getSubtotal());
            invoice.setTaxTotal(order.getTaxTotal());
            invoice.setDiscountTotal(order.getDiscountTotal());
            invoice.setGrandTotal(order.getGrandTotal());
            invoice.setPaidTotal(BigDecimal.ZERO);
            invoice.setDueTotal(order.getGrandTotal());

            // Set initial status
            invoice.setLifecycleStatus("DRAFT");
            invoice.setFinancialStatus("UNPAID");

            // Save the invoice first to get the ID
            Invoice savedInvoice = invoiceDao.save(invoice);

            // Create invoice items from order items when available
            for (OrderItem orderItem : orderItems) {
                InvoiceItem invoiceItem = new InvoiceItem();
                invoiceItem.setInvoice(savedInvoice);
                invoiceItem.setProduct(orderItem.getProduct());
                invoiceItem.setVariant(orderItem.getVariant());
                invoiceItem.setQuantity(orderItem.getQuantity());
                invoiceItem.setUnitPrice(orderItem.getUnitPrice());
                invoiceItem.setTaxAmount(orderItem.getTaxAmount() != null ? orderItem.getTaxAmount() : BigDecimal.ZERO);
                invoiceItem.setDiscountAmount(orderItem.getDiscountAmount() != null ? orderItem.getDiscountAmount() : BigDecimal.ZERO);
                invoiceItem.setLineTotal(orderItem.getLineTotal());

                invoiceDao.save(invoiceItem);
            }

            return savedInvoice;

        } catch (Exception e) {
            // Wrap any exception with more context
            throw new RuntimeException("Failed to generate invoice for order " + orderId + ": " + e.getMessage(), e);
        }
    }

    /**
     * Generate a unique invoice code
     */
    private String generateInvoiceCode() {
        String prefix = "INV";
        long timestamp = System.currentTimeMillis();
        int random = (int) (Math.random() * 1000);
        return String.format("%s-%d-%03d", prefix, timestamp, random);
    }

    /**
     * Calculate due date from invoice date
     */
    private LocalDate calculateDueDate(LocalDate invoiceDate, int creditDays) {
        return invoiceDate.plusDays(creditDays);
    }

    /**
     * Check if an order has an invoice
     */
    public boolean hasInvoice(Long orderId) {
        return invoiceDao.findByOrderId(orderId) != null;
    }

    /**
     * Get invoice for an order
     */
    public Invoice getInvoiceByOrder(Long orderId) {
        return invoiceDao.findByOrderId(orderId);
    }
}
