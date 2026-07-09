package com.krishisheba.product.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.product.dto.ProductVariantAttributeRequest;
import com.krishisheba.product.dto.ProductVariantAttributeResponse;
import com.krishisheba.product.service.ProductService;

@RestController
@RequestMapping("/api/product-variant-attributes")
public class ProductVariantAttributeController {
    private final ProductService service;
    public ProductVariantAttributeController(ProductService service) { this.service = service; }
    @GetMapping
    public ApiResponse<List<ProductVariantAttributeResponse>> getAll(@RequestParam(required = false) Long variantId) { return ApiResponse.success("Product variant attribute fetched successfully", service.getVariantAttributes(variantId)); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductVariantAttributeResponse> create(@RequestBody ProductVariantAttributeRequest request) { return ApiResponse.success("Product variant attribute created successfully", service.createVariantAttribute(request)); }
}
