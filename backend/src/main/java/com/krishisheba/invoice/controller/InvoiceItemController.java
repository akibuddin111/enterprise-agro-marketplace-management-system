package com.krishisheba.invoice.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.invoice.dto.InvoiceItemRequest;
import com.krishisheba.invoice.dto.InvoiceItemResponse;
import com.krishisheba.invoice.service.InvoiceService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/invoice-items")
public class InvoiceItemController {

    private final InvoiceService service;

    public InvoiceItemController(InvoiceService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<InvoiceItemResponse>> getAll(@RequestParam(required = false) Long invoiceId) {
        return ApiResponse.success("Invoice item fetched successfully", service.getInvoiceItems(invoiceId));
    }

    @GetMapping("/{id}")
    public ApiResponse<InvoiceItemResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Invoice item fetched successfully", service.getInvoiceItem(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<InvoiceItemResponse> create(@Valid @RequestBody InvoiceItemRequest request) {
        return ApiResponse.success("Invoice item created successfully", service.createInvoiceItem(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<InvoiceItemResponse> update(@PathVariable Long id, @Valid @RequestBody InvoiceItemRequest request) {
        return ApiResponse.success("Invoice item updated successfully", service.updateInvoiceItem(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteInvoiceItem(id);
        return ApiResponse.success("Invoice item deleted successfully");
    }
}
