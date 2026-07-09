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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.cart.dto.CartItemRequest;
import com.krishisheba.cart.dto.CartItemResponse;
import com.krishisheba.cart.service.CartService;
import com.krishisheba.common.response.ApiResponse;

@RestController
@RequestMapping("/api/cart-items")
public class CartItemController {

    private final CartService service;

    public CartItemController(CartService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<CartItemResponse>> getAll(@RequestParam(required = false) Long cartId) {
        return ApiResponse.success("Cart item fetched successfully", service.getCartItems(cartId));
    }

    @GetMapping("/{id}")
    public ApiResponse<CartItemResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Cart item fetched successfully", service.getCartItem(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CartItemResponse> create(@RequestBody CartItemRequest request) {
        return ApiResponse.success("Cart item created successfully", service.createCartItem(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<CartItemResponse> update(@PathVariable Long id, @RequestBody CartItemRequest request) {
        return ApiResponse.success("Cart item updated successfully", service.updateCartItem(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteCartItem(id);
        return ApiResponse.success("Cart item deleted successfully");
    }
}
