package com.krishisheba.quotation.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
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
import com.krishisheba.quotation.dto.QuotationRequest;
import com.krishisheba.quotation.dto.QuotationResponse;
import com.krishisheba.quotation.service.QuotationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/quotations")
public class QuotationController {

    private final QuotationService service;

    public QuotationController(QuotationService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<QuotationResponse>> getAll() {
        return ApiResponse.success("Quotation fetched successfully", service.getQuotations());
    }

    @GetMapping("/{id}")
    public ApiResponse<QuotationResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Quotation fetched successfully", service.getQuotation(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<QuotationResponse> create(@Valid @RequestBody QuotationRequest request) {
        return ApiResponse.success("Quotation created successfully", service.createQuotation(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<QuotationResponse> update(@PathVariable Long id, @Valid @RequestBody QuotationRequest request) {
        return ApiResponse.success("Quotation updated successfully", service.updateQuotation(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteQuotation(id);
        return ApiResponse.success("Quotation deleted successfully");
    }
}
