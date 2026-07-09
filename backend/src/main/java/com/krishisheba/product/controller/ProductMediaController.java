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
import org.springframework.web.multipart.MultipartFile;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.product.dto.ProductMediaRequest;
import com.krishisheba.product.dto.ProductMediaResponse;
import com.krishisheba.product.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/product-media")
public class ProductMediaController {
    private final ProductService service;
    public ProductMediaController(ProductService service) { this.service = service; }
    @GetMapping
    public ApiResponse<List<ProductMediaResponse>> getAll(@RequestParam(required = false) Long productId) { return ApiResponse.success("Product media fetched successfully", service.getMedia(productId)); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProductMediaResponse> create(@Valid @RequestBody ProductMediaRequest request) { return ApiResponse.success("Product media created successfully", service.createMedia(request)); }
    @PostMapping("/upload-image")
    public ApiResponse<ProductMediaResponse> uploadImage(@RequestParam Long productId, @RequestParam MultipartFile image) { return ApiResponse.success("Product image uploaded successfully", service.uploadProductImage(productId, image)); }
}
