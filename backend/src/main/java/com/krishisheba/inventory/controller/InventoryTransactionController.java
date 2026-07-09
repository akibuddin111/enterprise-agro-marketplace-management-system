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
import com.krishisheba.inventory.dto.InventoryTransactionRequest;
import com.krishisheba.inventory.dto.InventoryTransactionResponse;
import com.krishisheba.inventory.service.InventoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/inventory-transactions")
public class InventoryTransactionController {

    private final InventoryService service;

    public InventoryTransactionController(InventoryService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<InventoryTransactionResponse>> getAll(WebRequest request) {
        Map<String, String> filters = request.getParameterMap().entrySet().stream()
                .collect(Collectors.toMap(Map.Entry::getKey, entry -> entry.getValue()[0]));
        return ApiResponse.success("Inventory transaction fetched successfully", service.getInventoryTransactions(filters));
    }

    @GetMapping("/{id}")
    public ApiResponse<InventoryTransactionResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Inventory transaction fetched successfully", service.getInventoryTransaction(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<InventoryTransactionResponse> create(@Valid @RequestBody InventoryTransactionRequest request) {
        return ApiResponse.success("Inventory transaction created successfully", service.createInventoryTransaction(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<InventoryTransactionResponse> update(@PathVariable Long id, @Valid @RequestBody InventoryTransactionRequest request) {
        return ApiResponse.success("Inventory transaction updated successfully", service.updateInventoryTransaction(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteInventoryTransaction(id);
        return ApiResponse.success("Inventory transaction deleted successfully");
    }
}
