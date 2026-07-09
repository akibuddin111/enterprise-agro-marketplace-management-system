package com.krishisheba.catalog.controller;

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

import com.krishisheba.catalog.dto.SubcategoryRequest;
import com.krishisheba.catalog.dto.SubcategoryResponse;
import com.krishisheba.catalog.service.CatalogService;
import com.krishisheba.common.response.ApiResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/subcategories")
public class SubcategoryController {

    private final CatalogService service;

    public SubcategoryController(CatalogService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<SubcategoryResponse>> getAll() {
        return ApiResponse.success("Subcategory fetched successfully", service.getSubcategories());
    }

    @GetMapping("/{id}")
    public ApiResponse<SubcategoryResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Subcategory fetched successfully", service.getSubcategory(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<SubcategoryResponse> create(@Valid @RequestBody SubcategoryRequest request) {
        return ApiResponse.success("Subcategory created successfully", service.createSubcategory(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<SubcategoryResponse> update(@PathVariable Long id, @Valid @RequestBody SubcategoryRequest request) {
        return ApiResponse.success("Subcategory updated successfully", service.updateSubcategory(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteSubcategory(id);
        return ApiResponse.success("Subcategory deleted successfully");
    }
}
