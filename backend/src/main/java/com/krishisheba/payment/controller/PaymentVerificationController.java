package com.krishisheba.payment.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.payment.dao.PaymentDao;
import com.krishisheba.payment.entity.Payment;
import com.krishisheba.payment.mapper.PaymentMapper;
import com.krishisheba.payment.dto.PaymentResponse;
import com.krishisheba.payment.service.PaymentVerificationService;
import com.krishisheba.payment.service.PaymentVerificationService.VerificationStats;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Payment Verification Controller - Manages payment verification workflow.
 *
 * <p>This controller provides endpoints for:
 * <ul>
 *   <li>Viewing pending payments</li>
 *   <li>Verifying payments</li>
 *   <li>Rejecting payments</li>
 *   <li>Getting verification statistics</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/payments")
public class PaymentVerificationController {

    private static final Logger log = LoggerFactory.getLogger(PaymentVerificationController.class);

    private final PaymentVerificationService paymentVerificationService;
    private final PaymentMapper paymentMapper;

    public PaymentVerificationController(
            PaymentVerificationService paymentVerificationService,
            PaymentMapper paymentMapper) {
        this.paymentVerificationService = paymentVerificationService;
        this.paymentMapper = paymentMapper;
    }

    /**
     * Get all pending payments
     * GET /api/payments/pending
     */
    @GetMapping("/pending")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getPendingPayments() {
        log.info("API: Fetching pending payments");
        List<Payment> pendingPayments = paymentVerificationService.getPendingPayments();
        List<PaymentResponse> responses = pendingPayments.stream()
            .map(paymentMapper::toResponse)
            .toList();
        return ResponseEntity.ok(ApiResponse.success("Pending payments fetched successfully", responses));
    }

    /**
     * Verify a payment
     * POST /api/payments/{id}/verify
     */
    @PostMapping("/{id}/verify")
    public ResponseEntity<ApiResponse<PaymentResponse>> verifyPayment(
            @PathVariable Long id,
            @RequestBody VerificationRequest request
    ) {
        log.info("API: Verifying payment {} with notes: {}", id, request.notes());
        Payment payment = paymentVerificationService.verifyPayment(id, request.notes(), request.verifiedBy());
        return ResponseEntity.ok(ApiResponse.success("Payment verified successfully", paymentMapper.toResponse(payment)));
    }

    /**
     * Reject a payment
     * POST /api/payments/{id}/reject
     */
    @PostMapping("/{id}/reject")
    public ResponseEntity<ApiResponse<PaymentResponse>> rejectPayment(
            @PathVariable Long id,
            @RequestBody RejectionRequest request
    ) {
        log.info("API: Rejecting payment {} for reason: {}", id, request.reason());
        Payment payment = paymentVerificationService.rejectPayment(id, request.reason(), request.rejectedBy());
        return ResponseEntity.ok(ApiResponse.success("Payment rejected successfully", paymentMapper.toResponse(payment)));
    }

    /**
     * Get verification statistics
     * GET /api/payments/verification-stats
     */
    @GetMapping("/verification-stats")
    public ResponseEntity<ApiResponse<VerificationStats>> getVerificationStats() {
        log.info("API: Fetching verification statistics");
        VerificationStats stats = paymentVerificationService.getVerificationStats();
        return ResponseEntity.ok(ApiResponse.success("Verification statistics fetched successfully", stats));
    }

    /**
     * Request DTO for payment verification
     */
    public record VerificationRequest(
        String notes,
        String verifiedBy
    ) {}

    /**
     * Request DTO for payment rejection
     */
    public record RejectionRequest(
        String reason,
        String rejectedBy
    ) {}
}