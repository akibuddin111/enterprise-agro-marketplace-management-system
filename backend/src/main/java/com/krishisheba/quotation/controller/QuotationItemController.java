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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.quotation.dto.QuotationItemRequest;
import com.krishisheba.quotation.dto.QuotationItemResponse;
import com.krishisheba.quotation.service.QuotationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/quotation-items")
public class QuotationItemController {

    private final QuotationService service;

    public QuotationItemController(QuotationService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<QuotationItemResponse>> getAll(@RequestParam(required = false) Long quotationId) {
        return ApiResponse.success("Quotation item fetched successfully", service.getQuotationItems(quotationId));
    }

    @GetMapping("/{id}")
    public ApiResponse<QuotationItemResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Quotation item fetched successfully", service.getQuotationItem(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<QuotationItemResponse> create(@Valid @RequestBody QuotationItemRequest request) {
        return ApiResponse.success("Quotation item created successfully", service.createQuotationItem(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<QuotationItemResponse> update(@PathVariable Long id, @Valid @RequestBody QuotationItemRequest request) {
        return ApiResponse.success("Quotation item updated successfully", service.updateQuotationItem(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteQuotationItem(id);
        return ApiResponse.success("Quotation item deleted successfully");
    }
}
