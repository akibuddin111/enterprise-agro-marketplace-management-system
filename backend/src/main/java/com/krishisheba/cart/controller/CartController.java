package com.krishisheba.cart.controller;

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

import com.krishisheba.cart.dto.CartRequest;
import com.krishisheba.cart.dto.CartResponse;
import com.krishisheba.cart.service.CartService;
import com.krishisheba.common.response.ApiResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/carts")
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<CartResponse>> getAll() {
        return ApiResponse.success("Cart fetched successfully", service.getCarts());
    }

    @GetMapping("/{id}")
    public ApiResponse<CartResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Cart fetched successfully", service.getCart(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CartResponse> create(@Valid @RequestBody CartRequest request) {
        return ApiResponse.success("Cart created successfully", service.createCart(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<CartResponse> update(@PathVariable Long id, @Valid @RequestBody CartRequest request) {
        return ApiResponse.success("Cart updated successfully", service.updateCart(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteCart(id);
        return ApiResponse.success("Cart deleted successfully");
    }
}
