package com.krishisheba.invoice.service;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishisheba.common.enums.InvoiceStatus;
import com.krishisheba.invoice.dao.InvoiceDao;
import com.krishisheba.invoice.entity.Invoice;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Invoice Status Service - Manages invoice status transitions and workflows.
 *
 * <p>This service handles:
 * <ul>
 *   <li>Invoice status transitions (DRAFT → SENT → PAID → CANCELLED)</li>
 *   <li>Payment processing and status updates</li>
 *   <li>Invoice validation and approval</li>
 *   <li>Financial status management</li>
 * </ul>
 */
@Service
public class InvoiceStatusService {

    private static final Logger log = LoggerFactory.getLogger(InvoiceStatusService.class);

    private final InvoiceDao invoiceDao;

    public InvoiceStatusService(InvoiceDao invoiceDao) {
        this.invoiceDao = invoiceDao;
    }

    /**
     * Transitions an invoice from DRAFT to SENT status.
     * This is typically done when the invoice is sent to the customer.
     *
     * @param invoiceId the invoice ID
     * @param changedBy who made the change (user ID or SYSTEM)
     * @return updated invoice
     */
    @Transactional
    public Invoice markAsSent(Long invoiceId, String changedBy) {
        log.info("Marking invoice {} as SENT by {}", invoiceId, changedBy);

        Invoice invoice = invoiceDao.findInvoice(invoiceId);

        // Validate current status
        InvoiceStatus currentStatus = InvoiceStatus.valueOf(invoice.getLifecycleStatus());
        if (!currentStatus.canTransitionTo(InvoiceStatus.SENT)) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Cannot send invoice from status: %s", currentStatus)
            );
        }

        // Update status
        String oldStatus = invoice.getLifecycleStatus();
        invoice.setLifecycleStatus(InvoiceStatus.SENT.name());
        invoiceDao.update(invoice);

        log.info("Invoice {} marked as SENT by {}", invoiceId, changedBy);
        return invoice;
    }

    /**
     * Records a payment for an invoice.
     * Updates financial status and lifecycle status accordingly.
     *
     * @param invoiceId the invoice ID
     * @param amount the payment amount
     * @param paymentMethod the payment method (BANK_TRANSFER, CASH, CHECK, etc.)
     * @param transactionId the payment transaction ID
     * @param changedBy who recorded the payment
     * @return updated invoice
     */
    @Transactional
    public Invoice recordPayment(Long invoiceId, BigDecimal amount, String paymentMethod, String transactionId, String changedBy) {
        log.info("Recording payment of {} for invoice {} via {} by {}", amount, invoiceId, paymentMethod, changedBy);

        Invoice invoice = invoiceDao.findInvoice(invoiceId);

        // Validate payment amount
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new com.krishisheba.common.exception.BadRequestException("Payment amount must be positive");
        }

        // Update paid total
        BigDecimal currentPaid = invoice.getPaidTotal() != null ? invoice.getPaidTotal() : BigDecimal.ZERO;
        BigDecimal newPaidTotal = currentPaid.add(amount);

        // Check for overpayment
        if (newPaidTotal.compareTo(invoice.getGrandTotal()) > 0) {
            log.warn("Payment amount exceeds due total. Invoice: {}, Due: {}, Paid: {}, New Total: {}",
                invoiceId, invoice.getGrandTotal(), currentPaid, newPaidTotal);
        }

        invoice.setPaidTotal(newPaidTotal);

        // Update due total
        BigDecimal newDueTotal = invoice.getGrandTotal().subtract(newPaidTotal);
        invoice.setDueTotal(newDueTotal.max(BigDecimal.ZERO));

        // Update lifecycle and financial status based on payment
        InvoiceStatus currentLifecycleStatus = InvoiceStatus.valueOf(invoice.getLifecycleStatus());

        if (newDueTotal.compareTo(BigDecimal.ZERO) <= 0) {
            // Fully paid
            if (currentLifecycleStatus.canTransitionTo(InvoiceStatus.PAID)) {
                invoice.setLifecycleStatus(InvoiceStatus.PAID.name());
            }
            invoice.setFinancialStatus("PAID");
        } else if (newPaidTotal.compareTo(BigDecimal.ZERO) > 0) {
            // Partially paid
            if (currentLifecycleStatus.canTransitionTo(InvoiceStatus.PARTIALLY_PAID)) {
                invoice.setLifecycleStatus(InvoiceStatus.PARTIALLY_PAID.name());
            }
            invoice.setFinancialStatus("PARTIALLY_PAID");
        }

        invoiceDao.update(invoice);

        log.info("Payment recorded for invoice {}. Amount: {}, New Paid Total: {}, New Due Total: {}, New Status: {}",
            invoiceId, amount, newPaidTotal, newDueTotal, invoice.getLifecycleStatus());

        return invoice;
    }

    /**
     * Marks an invoice as overdue.
     * This is typically called by a scheduled job checking due dates.
     *
     * @param invoiceId the invoice ID
     * @return updated invoice
     */
    @Transactional
    public Invoice markAsOverdue(Long invoiceId) {
        log.info("Marking invoice {} as OVERDUE", invoiceId);

        Invoice invoice = invoiceDao.findInvoice(invoiceId);

        // Validate current status
        InvoiceStatus currentStatus = InvoiceStatus.valueOf(invoice.getLifecycleStatus());
        if (!currentStatus.canTransitionTo(InvoiceStatus.OVERDUE)) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Cannot mark invoice as overdue from status: %s", currentStatus)
            );
        }

        // Check if actually overdue
        if (invoice.getDueDate() != null && invoice.getDueDate().isAfter(LocalDate.now())) {
            throw new com.krishisheba.common.exception.BadRequestException(
                "Invoice is not yet due"
            );
        }

        // Check if already paid
        if ("PAID".equals(invoice.getFinancialStatus())) {
            throw new com.krishisheba.common.exception.BadRequestException(
                "Cannot mark paid invoice as overdue"
            );
        }

        // Update status
        invoice.setLifecycleStatus(InvoiceStatus.OVERDUE.name());
        invoiceDao.update(invoice);

        log.info("Invoice {} marked as OVERDUE", invoiceId);
        return invoice;
    }

    /**
     * Cancels an invoice.
     * Only invoices in DRAFT or SENT status can be cancelled.
     *
     * @param invoiceId the invoice ID
     * @param reason the cancellation reason
     * @param changedBy who cancelled the invoice
     * @return updated invoice
     */
    @Transactional
    public Invoice cancelInvoice(Long invoiceId, String reason, String changedBy) {
        log.info("Cancelling invoice {} by {} for reason: {}", invoiceId, changedBy, reason);

        Invoice invoice = invoiceDao.findInvoice(invoiceId);

        // Validate current status
        InvoiceStatus currentStatus = InvoiceStatus.valueOf(invoice.getLifecycleStatus());
        if (!currentStatus.canCancel()) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Cannot cancel invoice from status: %s", currentStatus)
            );
        }

        // Check if payments have been made
        BigDecimal paidTotal = invoice.getPaidTotal() != null ? invoice.getPaidTotal() : BigDecimal.ZERO;
        if (paidTotal.compareTo(BigDecimal.ZERO) > 0) {
            throw new com.krishisheba.common.exception.BadRequestException(
                "Cannot cancel invoice with payments. Please refund payments first."
            );
        }

        // Update status
        invoice.setLifecycleStatus(InvoiceStatus.CANCELLED.name());
        invoice.setFinancialStatus("CANCELLED");
        invoiceDao.update(invoice);

        log.info("Invoice {} cancelled by {}. Reason: {}", invoiceId, changedBy, reason);
        return invoice;
    }

    /**
     * Voids an invoice.
     * This is typically done for invoices that were created in error.
     * Only invoices in DRAFT status can be voided.
     *
     * @param invoiceId the invoice ID
     * @param reason the void reason
     * @param changedBy who voided the invoice
     * @return updated invoice
     */
    @Transactional
    public Invoice voidInvoice(Long invoiceId, String reason, String changedBy) {
        log.info("Voiding invoice {} by {} for reason: {}", invoiceId, changedBy, reason);

        Invoice invoice = invoiceDao.findInvoice(invoiceId);

        // Validate current status - only DRAFT can be voided
        InvoiceStatus currentStatus = InvoiceStatus.valueOf(invoice.getLifecycleStatus());
        if (currentStatus != InvoiceStatus.DRAFT) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Cannot void invoice from status: %s. Only DRAFT invoices can be voided.", currentStatus)
            );
        }

        // Update status
        invoice.setLifecycleStatus(InvoiceStatus.VOID.name());
        invoice.setFinancialStatus("VOID");
        invoiceDao.update(invoice);

        log.info("Invoice {} voided by {}. Reason: {}", invoiceId, changedBy, reason);
        return invoice;
    }

    /**
     * Gets invoices that are overdue or approaching due date.
     *
     * @param daysBeforeDue how many days before due date to include
     * @return list of invoices needing attention
     */
    @Transactional(readOnly = true)
    public java.util.List<Invoice> getInvoicesRequiringAttention(int daysBeforeDue) {
        log.info("Fetching invoices requiring attention ({} days before due)", daysBeforeDue);

        java.util.List<Invoice> allInvoices = invoiceDao.findInvoices();
        LocalDate attentionDate = LocalDate.now().plusDays(daysBeforeDue);

        return allInvoices.stream()
            .filter(invoice -> {
                // Include unpaid invoices
                if ("PAID".equals(invoice.getFinancialStatus()) || "CANCELLED".equals(invoice.getFinancialStatus()) || "VOID".equals(invoice.getFinancialStatus())) {
                    return false;
                }

                // Include overdue or approaching due date
                if (invoice.getDueDate() != null && invoice.getDueDate().isBefore(attentionDate)) {
                    return true;
                }

                return false;
            })
            .toList();
    }
}
