package com.krishisheba.invoice.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.invoice.dto.InvoiceResponse;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.invoice.mapper.InvoiceMapper;
import com.krishisheba.invoice.service.InvoiceStatusService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Invoice Status Controller - Manages invoice status transitions.
 *
 * <p>This controller provides endpoints for:
 * <ul>
 *   <li>Sending invoices (DRAFT → SENT)</li>
 *   <li>Recording payments and updating financial status</li>
 *   <li>Cancelling and voiding invoices</li>
 *   <li>Managing overdue invoices</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/invoices")
public class InvoiceStatusController {

    private static final Logger log = LoggerFactory.getLogger(InvoiceStatusController.class);

    private final InvoiceStatusService invoiceStatusService;
    private final InvoiceMapper invoiceMapper;

    public InvoiceStatusController(InvoiceStatusService invoiceStatusService, InvoiceMapper invoiceMapper) {
        this.invoiceStatusService = invoiceStatusService;
        this.invoiceMapper = invoiceMapper;
    }

    /**
     * Marks an invoice as sent to the customer.
     * POST /api/invoices/{id}/send
     *
     * @param id the invoice ID
     * @return updated invoice response
     */
    @PostMapping("/{id}/send")
    public ResponseEntity<ApiResponse<InvoiceResponse>> markAsSent(@PathVariable Long id) {
        log.info("API: Marking invoice {} as sent", id);
        Invoice invoice = invoiceStatusService.markAsSent(id, "API_USER");
        return ResponseEntity.ok(ApiResponse.success("Invoice marked as sent", invoiceMapper.toResponse(invoice)));
    }

    /**
     * Records a payment for an invoice.
     * POST /api/invoices/{id}/payments
     *
     * @param id the invoice ID
     * @param request payment request with amount, method, transaction ID
     * @return updated invoice response
     */
    @PostMapping("/{id}/payments")
    public ResponseEntity<ApiResponse<InvoiceResponse>> recordPayment(
        @PathVariable Long id,
        @RequestBody PaymentRequest request
    ) {
        log.info("API: Recording payment of {} for invoice {}", request.amount(), id);
        Invoice invoice = invoiceStatusService.recordPayment(
            id,
            request.amount(),
            request.paymentMethod(),
            request.transactionId(),
            "API_USER"
        );
        return ResponseEntity.ok(ApiResponse.success("Payment recorded successfully", invoiceMapper.toResponse(invoice)));
    }

    /**
     * Marks an invoice as overdue.
     * POST /api/invoices/{id}/mark-overdue
     *
     * @param id the invoice ID
     * @return updated invoice response
     */
    @PostMapping("/{id}/mark-overdue")
    public ResponseEntity<ApiResponse<InvoiceResponse>> markAsOverdue(@PathVariable Long id) {
        log.info("API: Marking invoice {} as overdue", id);
        Invoice invoice = invoiceStatusService.markAsOverdue(id);
        return ResponseEntity.ok(ApiResponse.success("Invoice marked as overdue", invoiceMapper.toResponse(invoice)));
    }

    /**
     * Cancels an invoice.
     * POST /api/invoices/{id}/cancel
     *
     * @param id the invoice ID
     * @param request cancellation request with reason
     * @return updated invoice response
     */
    @PostMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<InvoiceResponse>> cancelInvoice(
        @PathVariable Long id,
        @RequestBody CancellationRequest request
    ) {
        log.info("API: Cancelling invoice {} for reason: {}", id, request.reason());
        Invoice invoice = invoiceStatusService.cancelInvoice(id, request.reason(), "API_USER");
        return ResponseEntity.ok(ApiResponse.success("Invoice cancelled successfully", invoiceMapper.toResponse(invoice)));
    }

    /**
     * Voids an invoice.
     * POST /api/invoices/{id}/void
     *
     * @param id the invoice ID
     * @param request void request with reason
     * @return updated invoice response
     */
    @PostMapping("/{id}/void")
    public ResponseEntity<ApiResponse<InvoiceResponse>> voidInvoice(
        @PathVariable Long id,
        @RequestBody VoidRequest request
    ) {
        log.info("API: Voiding invoice {} for reason: {}", id, request.reason());
        Invoice invoice = invoiceStatusService.voidInvoice(id, request.reason(), "API_USER");
        return ResponseEntity.ok(ApiResponse.success("Invoice voided successfully", invoiceMapper.toResponse(invoice)));
    }

    /**
     * Gets invoices that are overdue or approaching due date.
     * GET /api/invoices/requiring-attention
     *
     * @param daysBeforeDue how many days before due date to include (default: 7)
     * @return list of invoices requiring attention
     */
    @GetMapping("/requiring-attention")
    public ResponseEntity<ApiResponse<List<InvoiceResponse>>> getInvoicesRequiringAttention(
        @RequestParam(defaultValue = "7") int daysBeforeDue
    ) {
        log.info("API: Fetching invoices requiring attention ({} days before due)", daysBeforeDue);
        List<Invoice> invoices = invoiceStatusService.getInvoicesRequiringAttention(daysBeforeDue);
        List<InvoiceResponse> responses = invoices.stream()
            .map(invoiceMapper::toResponse)
            .toList();
        return ResponseEntity.ok(ApiResponse.success("Invoices fetched successfully", responses));
    }

    /**
     * Request DTO for recording payments.
     */
    public record PaymentRequest(
        BigDecimal amount,
        String paymentMethod,
        String transactionId
    ) {}

    /**
     * Request DTO for cancelling invoices.
     */
    public record CancellationRequest(
        String reason
    ) {}

    /**
     * Request DTO for voiding invoices.
     */
    public record VoidRequest(
        String reason
    ) {}
}
