package com.krishisheba.catalog.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.catalog.dto.ProductAttributeRequest;
import com.krishisheba.catalog.dto.ProductAttributeResponse;
import com.krishisheba.catalog.service.CatalogService;
import com.krishisheba.common.response.ApiResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/product-attributes")
public class ProductAttributeController {

    private final CatalogService service;

    public ProductAttributeController(CatalogService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<ProductAttributeResponse>> getAll() {
        return ApiResponse.success("Product attribute fetched successfully", service.getProductAttributes());
    }

    @GetMapping("/{id}")
    public ApiResponse<ProductAttributeResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Product attribute fetched successfully", service.getProductAttribute(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductAttributeResponse> create(@Valid @RequestBody ProductAttributeRequest request) {
        return ApiResponse.success("Product attribute created successfully", service.createProductAttribute(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<ProductAttributeResponse> update(@PathVariable Long id, @Valid @RequestBody ProductAttributeRequest request) {
        return ApiResponse.success("Product attribute updated successfully", service.updateProductAttribute(id, request));
    }
}
