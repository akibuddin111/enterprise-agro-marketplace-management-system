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

import com.krishisheba.catalog.dto.ProductAttributeValueRequest;
import com.krishisheba.catalog.dto.ProductAttributeValueResponse;
import com.krishisheba.catalog.service.CatalogService;
import com.krishisheba.common.response.ApiResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/product-attribute-values")
public class ProductAttributeValueController {

    private final CatalogService service;

    public ProductAttributeValueController(CatalogService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<ProductAttributeValueResponse>> getAll() {
        return ApiResponse.success("Product attribute value fetched successfully", service.getProductAttributeValues());
    }

    @GetMapping("/{id}")
    public ApiResponse<ProductAttributeValueResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Product attribute value fetched successfully", service.getProductAttributeValue(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductAttributeValueResponse> create(@Valid @RequestBody ProductAttributeValueRequest request) {
        return ApiResponse.success("Product attribute value created successfully", service.createProductAttributeValue(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<ProductAttributeValueResponse> update(@PathVariable Long id, @Valid @RequestBody ProductAttributeValueRequest request) {
        return ApiResponse.success("Product attribute value updated successfully", service.updateProductAttributeValue(id, request));
    }
}
