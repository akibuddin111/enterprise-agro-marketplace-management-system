package com.krishisheba.payment.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.payment.dto.PaymentAllocationRequest;
import com.krishisheba.payment.dto.PaymentAllocationResponse;
import com.krishisheba.payment.dto.PaymentMethodResponse;
import com.krishisheba.payment.dto.PaymentRequest;
import com.krishisheba.payment.dto.PaymentResponse;
import com.krishisheba.payment.entity.Payment;
import com.krishisheba.payment.entity.PaymentAllocation;
import com.krishisheba.payment.entity.PaymentMethod;
import com.krishisheba.vendor.entity.Vendor;

@Component
public class PaymentMapper {

    public PaymentMethodResponse toResponse(PaymentMethod method) {
        return new PaymentMethodResponse(method.getId(), method.getMethodCode(), method.getName(), method.getStatus());
    }

    public Payment toPayment(PaymentRequest request, Invoice invoice, Company company, Vendor vendor, PaymentMethod paymentMethod) {
        Payment payment = new Payment();
        updatePayment(payment, request, invoice, company, vendor, paymentMethod);
        return payment;
    }

    public void updatePayment(Payment payment, PaymentRequest request, Invoice invoice, Company company, Vendor vendor, PaymentMethod paymentMethod) {
        payment.setPaymentCode(valueOrCurrent(request.paymentCode(), payment.getPaymentCode()));
        payment.setInvoice(invoice);
        payment.setCompany(company);
        payment.setVendor(vendor);
        payment.setPaymentMethod(paymentMethod);
        payment.setAmount(request.amount());
        payment.setPaymentDate(request.paymentDate());
        payment.setReferenceNumber(request.referenceNumber());
        payment.setVerificationStatus(valueOrDefault(request.verificationStatus(), payment.getVerificationStatus(), "PENDING"));
        payment.setStatus(valueOrDefault(request.status(), payment.getStatus(), "UNPAID"));
        payment.setNotes(request.notes());
        payment.setVerifiedBy(request.verifiedBy());
        payment.setVerifiedAt(request.verifiedAt());
    }

    public PaymentResponse toResponse(Payment payment) {
        return new PaymentResponse(
                payment.getId(),
                payment.getPaymentCode(),
                payment.getInvoice() == null ? null : payment.getInvoice().getId(),
                payment.getInvoice() == null ? null : payment.getInvoice().getInvoiceCode(),
                payment.getCompany() == null ? null : payment.getCompany().getId(),
                payment.getCompany() == null ? null : payment.getCompany().getCompanyName(),
                payment.getVendor() == null ? null : payment.getVendor().getId(),
                payment.getVendor() == null ? null : payment.getVendor().getVendorName(),
                payment.getPaymentMethod() == null ? null : payment.getPaymentMethod().getId(),
                payment.getPaymentMethod() == null ? null : payment.getPaymentMethod().getName(),
                payment.getAmount(),
                payment.getPaymentDate(),
                payment.getReferenceNumber(),
                payment.getVerificationStatus(),
                payment.getStatus(),
                payment.getNotes(),
                payment.getVerifiedBy(),
                payment.getVerifiedAt(),
                payment.getCreatedAt(),
                payment.getUpdatedAt());
    }

    public PaymentAllocation toAllocation(PaymentAllocationRequest request, Payment payment, Invoice invoice, Company company) {
        PaymentAllocation allocation = new PaymentAllocation();
        updateAllocation(allocation, request, payment, invoice, company);
        return allocation;
    }

    public void updateAllocation(PaymentAllocation allocation, PaymentAllocationRequest request, Payment payment, Invoice invoice, Company company) {
        allocation.setAllocationCode(valueOrCurrent(request.allocationCode(), allocation.getAllocationCode()));
        allocation.setPayment(payment);
        allocation.setInvoice(invoice);
        allocation.setCompany(company);
        allocation.setAllocatedAmount(request.allocatedAmount());
        allocation.setAllocationDate(request.allocationDate());
        allocation.setAllocationStatus(valueOrDefault(request.allocationStatus(), allocation.getAllocationStatus(), "DRAFT"));
        allocation.setRemarks(request.remarks());
    }

    public PaymentAllocationResponse toResponse(PaymentAllocation allocation) {
        return new PaymentAllocationResponse(
                allocation.getId(),
                allocation.getAllocationCode(),
                allocation.getPayment() == null ? null : allocation.getPayment().getId(),
                allocation.getPayment() == null ? null : allocation.getPayment().getPaymentCode(),
                allocation.getInvoice() == null ? null : allocation.getInvoice().getId(),
                allocation.getInvoice() == null ? null : allocation.getInvoice().getInvoiceCode(),
                allocation.getCompany() == null ? null : allocation.getCompany().getCompanyName(),
                allocation.getAllocatedAmount(),
                allocation.getAllocationDate(),
                allocation.getAllocationStatus(),
                allocation.getRemarks(),
                allocation.getCreatedAt(),
                allocation.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String current, String fallback) {
        if (value != null && !value.isBlank()) {
            return value;
        }
        if (current != null && !current.isBlank()) {
            return current;
        }
        return fallback;
    }
}
