package com.krishisheba.product.controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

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
import org.springframework.web.context.request.WebRequest;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.product.dto.ProductRequest;
import com.krishisheba.product.dto.ProductResponse;
import com.krishisheba.product.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService service;
    public ProductController(ProductService service) { this.service = service; }
    @GetMapping
    public ApiResponse<List<ProductResponse>> getAll(WebRequest request) {
        Map<String, String> filters = request.getParameterMap().entrySet().stream().collect(Collectors.toMap(Map.Entry::getKey, e -> e.getValue()[0]));
        return ApiResponse.success("Product fetched successfully", service.getProducts(filters));
    }
    @GetMapping("/{id}")
    public ApiResponse<ProductResponse> getById(@PathVariable Long id) { return ApiResponse.success("Product fetched successfully", service.getProduct(id)); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductResponse> create(@Valid @RequestBody ProductRequest request) { return ApiResponse.success("Product created successfully", service.createProduct(request)); }
    @PutMapping("/{id}")
    public ApiResponse<ProductResponse> update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) { return ApiResponse.success("Product updated successfully", service.updateProduct(id, request)); }
    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) { service.deleteProduct(id); return ApiResponse.success("Product deleted successfully"); }
    @PostMapping("/{id}/approve")
    public ApiResponse<ProductResponse> approve(@PathVariable Long id) { return ApiResponse.success("Product approved successfully", service.approve(id)); }
    @PostMapping("/{id}/reject")
    public ApiResponse<ProductResponse> reject(@PathVariable Long id) { return ApiResponse.success("Product rejected successfully", service.reject(id)); }
}
