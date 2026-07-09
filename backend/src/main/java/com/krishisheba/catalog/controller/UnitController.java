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

import com.krishisheba.catalog.dto.UnitRequest;
import com.krishisheba.catalog.dto.UnitResponse;
import com.krishisheba.catalog.service.CatalogService;
import com.krishisheba.common.response.ApiResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/units")
public class UnitController {

    private final CatalogService service;

    public UnitController(CatalogService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<UnitResponse>> getAll() {
        return ApiResponse.success("Unit fetched successfully", service.getUnits());
    }

    @GetMapping("/{id}")
    public ApiResponse<UnitResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Unit fetched successfully", service.getUnit(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<UnitResponse> create(@Valid @RequestBody UnitRequest request) {
        return ApiResponse.success("Unit created successfully", service.createUnit(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<UnitResponse> update(@PathVariable Long id, @Valid @RequestBody UnitRequest request) {
        return ApiResponse.success("Unit updated successfully", service.updateUnit(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteUnit(id);
        return ApiResponse.success("Unit deleted successfully");
    }
}
