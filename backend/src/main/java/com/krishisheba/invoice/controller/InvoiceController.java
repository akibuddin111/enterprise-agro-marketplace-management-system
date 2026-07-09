package com.krishisheba.invoice.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.invoice.dto.InvoiceRequest;
import com.krishisheba.invoice.dto.InvoiceResponse;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.invoice.mapper.InvoiceMapper;
import com.krishisheba.invoice.service.InvoiceGenerationService;
import com.krishisheba.invoice.service.InvoiceService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService service;
    private final InvoiceGenerationService invoiceGenerationService;
    private final InvoiceMapper invoiceMapper;

    public InvoiceController(InvoiceService service, InvoiceGenerationService invoiceGenerationService, InvoiceMapper invoiceMapper) {
        this.service = service;
        this.invoiceGenerationService = invoiceGenerationService;
        this.invoiceMapper = invoiceMapper;
    }

    @GetMapping
    public ApiResponse<List<InvoiceResponse>> getAll() {
        return ApiResponse.success("Invoice fetched successfully", service.getInvoices());
    }

    @GetMapping("/{id}")
    public ApiResponse<InvoiceResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Invoice fetched successfully", service.getInvoice(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<InvoiceResponse> create(@Valid @RequestBody InvoiceRequest request) {
        return ApiResponse.success("Invoice created successfully", service.createInvoice(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<InvoiceResponse> update(@PathVariable Long id, @Valid @RequestBody InvoiceRequest request) {
        return ApiResponse.success("Invoice updated successfully", service.updateInvoice(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteInvoice(id);
        return ApiResponse.success("Invoice deleted successfully");
    }

    /**
     * Generate invoice from order
     * POST /api/invoices/order/{orderId}/generate
     */
    @PostMapping("/order/{orderId}/generate")
    public ResponseEntity<ApiResponse<InvoiceResponse>> generateFromOrder(@PathVariable Long orderId) {
        try {
            Invoice invoice = invoiceGenerationService.generateFromOrder(orderId);
            return ResponseEntity.ok(ApiResponse.success("Invoice generated successfully from order", invoiceMapper.toDetailedResponse(invoice)));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.<InvoiceResponse>error(e.getMessage()));
        }
    }

    /**
     * Check if order has invoice
     * GET /api/invoices/order/{orderId}/exists
     */
    @GetMapping("/order/{orderId}/exists")
    public ResponseEntity<ApiResponse<Boolean>> hasInvoice(@PathVariable Long orderId) {
        boolean hasInvoice = invoiceGenerationService.hasInvoice(orderId);
        return ResponseEntity.ok(ApiResponse.success("Invoice existence checked successfully", hasInvoice));
    }

    /**
     * Get invoice by order
     * GET /api/invoices/order/{orderId}
     */
    @GetMapping("/order/{orderId}")
    public ResponseEntity<ApiResponse<InvoiceResponse>> getInvoiceByOrder(@PathVariable Long orderId) {
        Invoice invoice = invoiceGenerationService.getInvoiceByOrder(orderId);
        if (invoice != null) {
            return ResponseEntity.ok(ApiResponse.success("Invoice found", invoiceMapper.toDetailedResponse(invoice)));
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
