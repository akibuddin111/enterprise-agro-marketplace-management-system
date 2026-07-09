package com.krishisheba.product.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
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
import com.krishisheba.product.dto.ProductVariantRequest;
import com.krishisheba.product.dto.ProductVariantResponse;
import com.krishisheba.product.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/product-variants")
public class ProductVariantController {
    private final ProductService service;
    public ProductVariantController(ProductService service) { this.service = service; }
    @GetMapping
    public ApiResponse<List<ProductVariantResponse>> getAll(@RequestParam(required = false) Long productId) { return ApiResponse.success("Product variant fetched successfully", service.getVariants(productId)); }
    @GetMapping("/{id}")
    public ApiResponse<ProductVariantResponse> getById(@PathVariable Long id) { return ApiResponse.success("Product variant fetched successfully", service.getVariant(id)); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductVariantResponse> create(@Valid @RequestBody ProductVariantRequest request) { return ApiResponse.success("Product variant created successfully", service.createVariant(request)); }
    @PutMapping("/{id}")
    public ApiResponse<ProductVariantResponse> update(@PathVariable Long id, @Valid @RequestBody ProductVariantRequest request) { return ApiResponse.success("Product variant updated successfully", service.updateVariant(id, request)); }
}
