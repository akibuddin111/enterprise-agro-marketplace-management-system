package com.krishisheba.order.controller;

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
import com.krishisheba.order.dto.OrderItemRequest;
import com.krishisheba.order.dto.OrderItemResponse;
import com.krishisheba.order.service.OrderService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/order-items")
public class OrderItemController {

    private final OrderService service;

    public OrderItemController(OrderService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<OrderItemResponse>> getAll(@RequestParam(required = false) Long orderId) {
        return ApiResponse.success("Order item fetched successfully", service.getOrderItems(orderId));
    }

    @GetMapping("/{id}")
    public ApiResponse<OrderItemResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Order item fetched successfully", service.getOrderItem(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<OrderItemResponse> create(@Valid @RequestBody OrderItemRequest request) {
        return ApiResponse.success("Order item created successfully", service.createOrderItem(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<OrderItemResponse> update(@PathVariable Long id, @Valid @RequestBody OrderItemRequest request) {
        return ApiResponse.success("Order item updated successfully", service.updateOrderItem(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteOrderItem(id);
        return ApiResponse.success("Order item deleted successfully");
    }
}
