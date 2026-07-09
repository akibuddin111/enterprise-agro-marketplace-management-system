package com.krishisheba.payment.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.payment.dto.PaymentMethodResponse;
import com.krishisheba.payment.service.PaymentService;

@RestController
@RequestMapping("/api/payment-methods")
public class PaymentMethodController {

    private final PaymentService service;

    public PaymentMethodController(PaymentService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<PaymentMethodResponse>> getAll() {
        return ApiResponse.success("Payment method fetched successfully", service.getPaymentMethods());
    }
}
