package com.krishisheba.inventory.controller;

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
import com.krishisheba.inventory.dto.InventoryLevelRequest;
import com.krishisheba.inventory.dto.InventoryLevelResponse;
import com.krishisheba.inventory.service.InventoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/inventory-levels")
public class InventoryLevelController {

    private final InventoryService service;

    public InventoryLevelController(InventoryService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<InventoryLevelResponse>> getAll(WebRequest request) {
        Map<String, String> filters = request.getParameterMap().entrySet().stream()
                .collect(Collectors.toMap(Map.Entry::getKey, entry -> entry.getValue()[0]));
        return ApiResponse.success("Inventory level fetched successfully", service.getInventoryLevels(filters));
    }

    @GetMapping("/{id}")
    public ApiResponse<InventoryLevelResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Inventory level fetched successfully", service.getInventoryLevel(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<InventoryLevelResponse> create(@Valid @RequestBody InventoryLevelRequest request) {
        return ApiResponse.success("Inventory level created successfully", service.createInventoryLevel(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<InventoryLevelResponse> update(@PathVariable Long id, @Valid @RequestBody InventoryLevelRequest request) {
        return ApiResponse.success("Inventory level updated successfully", service.updateInventoryLevel(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteInventoryLevel(id);
        return ApiResponse.success("Inventory level deleted successfully");
    }
}
