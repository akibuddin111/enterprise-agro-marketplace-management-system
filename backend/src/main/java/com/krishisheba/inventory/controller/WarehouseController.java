package com.krishisheba.inventory.controller;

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

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.inventory.dto.WarehouseRequest;
import com.krishisheba.inventory.dto.WarehouseResponse;
import com.krishisheba.inventory.service.InventoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/warehouses")
public class WarehouseController {

    private final InventoryService service;

    public WarehouseController(InventoryService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<WarehouseResponse>> getAll() {
        return ApiResponse.success("Warehouse fetched successfully", service.getWarehouses());
    }

    @GetMapping("/{id}")
    public ApiResponse<WarehouseResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Warehouse fetched successfully", service.getWarehouse(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<WarehouseResponse> create(@Valid @RequestBody WarehouseRequest request) {
        return ApiResponse.success("Warehouse created successfully", service.createWarehouse(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<WarehouseResponse> update(@PathVariable Long id, @Valid @RequestBody WarehouseRequest request) {
        return ApiResponse.success("Warehouse updated successfully", service.updateWarehouse(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteWarehouse(id);
        return ApiResponse.success("Warehouse deleted successfully");
    }
}
