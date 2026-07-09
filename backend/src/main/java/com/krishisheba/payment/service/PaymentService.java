package com.krishisheba.payment.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.invoice.dao.InvoiceDao;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.payment.dao.PaymentDao;
import com.krishisheba.payment.dto.PaymentAllocationRequest;
import com.krishisheba.payment.dto.PaymentAllocationResponse;
import com.krishisheba.payment.dto.PaymentMethodResponse;
import com.krishisheba.payment.dto.PaymentRequest;
import com.krishisheba.payment.dto.PaymentResponse;
import com.krishisheba.payment.entity.Payment;
import com.krishisheba.payment.entity.PaymentAllocation;
import com.krishisheba.payment.entity.PaymentMethod;
import com.krishisheba.payment.mapper.PaymentMapper;
import com.krishisheba.vendor.dao.VendorDao;
import com.krishisheba.vendor.entity.Vendor;

@Service
public class PaymentService {

    private final PaymentDao paymentDao;
    private final InvoiceDao invoiceDao;
    private final CompanyDao companyDao;
    private final VendorDao vendorDao;
    private final PaymentMapper mapper;

    public PaymentService(PaymentDao paymentDao, InvoiceDao invoiceDao, CompanyDao companyDao, VendorDao vendorDao, PaymentMapper mapper) {
        this.paymentDao = paymentDao;
        this.invoiceDao = invoiceDao;
        this.companyDao = companyDao;
        this.vendorDao = vendorDao;
        this.mapper = mapper;
    }

    public List<PaymentMethodResponse> getPaymentMethods() {
        return paymentDao.findPaymentMethods().stream().map(mapper::toResponse).toList();
    }

    public List<PaymentResponse> getPayments() {
        return paymentDao.findPayments().stream().map(mapper::toResponse).toList();
    }

    public PaymentResponse getPayment(Long id) {
        return mapper.toResponse(paymentDao.findPayment(id));
    }

    public PaymentResponse createPayment(PaymentRequest request) {
        Invoice invoice = invoice(request.invoiceId());
        Company company = request.companyId() != null ? company(request.companyId()) : invoice == null ? null : invoice.getCompany();
        Payment payment = mapper.toPayment(request, invoice, company, vendor(request.vendorId()), paymentMethod(request.paymentMethodId()));

        // Save the payment
        Payment savedPayment = paymentDao.save(payment);

        // Update invoice financial status if payment is linked to an invoice
        if (invoice != null) {
            updateInvoiceFinancialStatus(invoice);
        }

        return mapper.toResponse(savedPayment);
    }

    public PaymentResponse updatePayment(Long id, PaymentRequest request) {
        Payment payment = paymentDao.findPayment(id);
        Invoice invoice = request.invoiceId() == null ? payment.getInvoice() : invoice(request.invoiceId());
        Company company = request.companyId() != null ? company(request.companyId()) : invoice == null ? payment.getCompany() : invoice.getCompany();
        Vendor vendor = request.vendorId() == null ? payment.getVendor() : vendor(request.vendorId());
        PaymentMethod method = request.paymentMethodId() == null ? payment.getPaymentMethod() : paymentMethod(request.paymentMethodId());
        mapper.updatePayment(payment, request, invoice, company, vendor, method);
        paymentDao.update(payment);
        return mapper.toResponse(payment);
    }

    public void deletePayment(Long id) {
        paymentDao.delete(paymentDao.findPayment(id));
    }

    public List<PaymentAllocationResponse> getAllocations() {
        return paymentDao.findAllocations().stream().map(mapper::toResponse).toList();
    }

    public PaymentAllocationResponse getAllocation(Long id) {
        return mapper.toResponse(paymentDao.findAllocation(id));
    }

    public PaymentAllocationResponse createAllocation(PaymentAllocationRequest request) {
        Invoice invoice = invoice(request.invoiceId());
        Company company = invoice == null ? null : invoice.getCompany();
        PaymentAllocation allocation = mapper.toAllocation(request, payment(request.paymentId()), invoice, company);
        return mapper.toResponse(paymentDao.save(allocation));
    }

    public PaymentAllocationResponse updateAllocation(Long id, PaymentAllocationRequest request) {
        PaymentAllocation allocation = paymentDao.findAllocation(id);
        Payment payment = request.paymentId() == null ? allocation.getPayment() : payment(request.paymentId());
        Invoice invoice = request.invoiceId() == null ? allocation.getInvoice() : invoice(request.invoiceId());
        Company company = invoice == null ? allocation.getCompany() : invoice.getCompany();
        mapper.updateAllocation(allocation, request, payment, invoice, company);
        paymentDao.update(allocation);
        return mapper.toResponse(allocation);
    }

    public void deleteAllocation(Long id) {
        paymentDao.delete(paymentDao.findAllocation(id));
    }

    private Invoice invoice(Long id) { return id == null ? null : invoiceDao.findInvoice(id); }
    private Company company(Long id) { return id == null ? null : companyDao.findById(id); }
    private Vendor vendor(Long id) { return id == null ? null : vendorDao.findById(id); }
    private PaymentMethod paymentMethod(Long id) { return id == null ? null : paymentDao.findPaymentMethod(id); }
    private Payment payment(Long id) { return id == null ? null : paymentDao.findPayment(id); }

    /**
     * Update invoice financial status based on payments
     */
    private void updateInvoiceFinancialStatus(Invoice invoice) {
        // Calculate total payments for this invoice
        List<Payment> payments = paymentDao.findPaymentsByInvoiceId(invoice.getId());
        java.math.BigDecimal totalPaid = payments.stream()
                .map(Payment::getAmount)
                .reduce(java.math.BigDecimal.ZERO, java.math.BigDecimal::add);

        // Update invoice totals
        invoice.setPaidTotal(totalPaid);
        invoice.setDueTotal(invoice.getGrandTotal().subtract(totalPaid));

        // Update financial status
        if (totalPaid.compareTo(invoice.getGrandTotal()) >= 0) {
            invoice.setFinancialStatus("PAID");
        } else if (totalPaid.compareTo(java.math.BigDecimal.ZERO) > 0) {
            invoice.setFinancialStatus("PARTIALLY_PAID");
        } else {
            invoice.setFinancialStatus("UNPAID");
        }

        invoiceDao.update(invoice);

        // Update order financial status if invoice has an order
        if (invoice.getOrder() != null) {
            updateOrderFinancialStatus(invoice.getOrder().getId(), invoice.getFinancialStatus());
        }
    }

    /**
     * Update order financial status based on invoice status
     */
    private void updateOrderFinancialStatus(Long orderId, String invoiceFinancialStatus) {
        // This would typically call an order service to update the order status
        // For now, we'll keep it simple and just update the invoice status
        // In a full implementation, you'd inject OrderDao and update the order
        System.out.println("Updating order " + orderId + " financial status to: " + invoiceFinancialStatus);
    }
}
