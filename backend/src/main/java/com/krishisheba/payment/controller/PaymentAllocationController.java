package com.krishisheba.payment.controller;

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
import com.krishisheba.payment.dto.PaymentAllocationRequest;
import com.krishisheba.payment.dto.PaymentAllocationResponse;
import com.krishisheba.payment.service.PaymentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/payment-allocations")
public class PaymentAllocationController {

    private final PaymentService service;

    public PaymentAllocationController(PaymentService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<PaymentAllocationResponse>> getAll() {
        return ApiResponse.success("Payment allocation fetched successfully", service.getAllocations());
    }

    @GetMapping("/{id}")
    public ApiResponse<PaymentAllocationResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Payment allocation fetched successfully", service.getAllocation(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PaymentAllocationResponse> create(@Valid @RequestBody PaymentAllocationRequest request) {
        return ApiResponse.success("Payment allocation created successfully", service.createAllocation(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<PaymentAllocationResponse> update(@PathVariable Long id, @Valid @RequestBody PaymentAllocationRequest request) {
        return ApiResponse.success("Payment allocation updated successfully", service.updateAllocation(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteAllocation(id);
        return ApiResponse.success("Payment allocation deleted successfully");
    }
}
