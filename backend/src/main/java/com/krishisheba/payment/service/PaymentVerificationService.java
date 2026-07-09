package com.krishisheba.payment.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishisheba.payment.dao.PaymentDao;
import com.krishisheba.payment.entity.Payment;

@Service
public class PaymentVerificationService {

    private final PaymentDao paymentDao;

    public PaymentVerificationService(PaymentDao paymentDao) {
        this.paymentDao = paymentDao;
    }

    /**
     * Get all pending payments
     */
    public List<Payment> getPendingPayments() {
        return paymentDao.findPayments().stream()
                .filter(p -> "PENDING".equals(p.getVerificationStatus()))
                .toList();
    }

    /**
     * Verify a payment
     */
    @Transactional
    public Payment verifyPayment(Long paymentId, String notes, String verifiedBy) {
        Payment payment = paymentDao.findPayment(paymentId);

        if ("VERIFIED".equals(payment.getVerificationStatus())) {
            throw new RuntimeException("Payment is already verified");
        }

        payment.setVerificationStatus("VERIFIED");
        payment.setStatus("PAID");
        payment.setVerifiedBy(verifiedBy);
        payment.setVerifiedAt(LocalDateTime.now());

        if (notes != null && !notes.isEmpty()) {
            payment.setNotes(payment.getNotes() != null
                    ? payment.getNotes() + "\n[Verification Notes]: " + notes
                    : "[Verification Notes]: " + notes);
        }

        return paymentDao.update(payment);
    }

    /**
     * Reject a payment
     */
    @Transactional
    public Payment rejectPayment(Long paymentId, String reason, String rejectedBy) {
        Payment payment = paymentDao.findPayment(paymentId);

        if ("VERIFIED".equals(payment.getVerificationStatus())) {
            throw new RuntimeException("Cannot reject a verified payment");
        }

        payment.setVerificationStatus("REJECTED");
        payment.setStatus("FAILED");
        payment.setVerifiedBy(rejectedBy);
        payment.setVerifiedAt(LocalDateTime.now());

        String rejectionNotes = "[Rejection Reason]: " + reason;
        payment.setNotes(payment.getNotes() != null
                ? payment.getNotes() + "\n" + rejectionNotes
                : rejectionNotes);

        return paymentDao.update(payment);
    }

    /**
     * Get verification statistics
     */
    public VerificationStats getVerificationStats() {
        List<Payment> allPayments = paymentDao.findPayments();

        long totalPending = allPayments.stream()
                .filter(p -> "PENDING".equals(p.getVerificationStatus()))
                .count();

        long totalVerified = allPayments.stream()
                .filter(p -> "VERIFIED".equals(p.getVerificationStatus()))
                .count();

        long totalRejected = allPayments.stream()
                .filter(p -> "REJECTED".equals(p.getVerificationStatus()))
                .count();

        return new VerificationStats(
                totalPending,
                totalVerified,
                totalRejected,
                allPayments.size()
        );
    }

    // Verification stats record
    public record VerificationStats(
        long totalPending,
        long totalVerified,
        long totalRejected,
        long totalPayments
    ) {}
}