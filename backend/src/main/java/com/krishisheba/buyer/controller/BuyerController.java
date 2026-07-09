package com.krishisheba.buyer.controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.request.WebRequest;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.buyer.dto.BuyerRequest;
import com.krishisheba.buyer.dto.BuyerResponse;
import com.krishisheba.buyer.service.BuyerService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/buyers")
public class BuyerController {

    private final BuyerService service;

    public BuyerController(BuyerService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BuyerResponse> create(@Valid @RequestBody BuyerRequest request) {
        return ApiResponse.success("Buyer created successfully", service.create(request));
    }

    @GetMapping
    public ApiResponse<List<BuyerResponse>> getAll(WebRequest request) {
        Map<String, String> filters = request.getParameterMap().entrySet().stream()
                .collect(Collectors.toMap(Map.Entry::getKey, entry -> entry.getValue()[0]));
        return ApiResponse.success("Buyers fetched successfully", service.getAll(filters));
    }

    @GetMapping("/{id}")
    public ApiResponse<BuyerResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Buyer fetched successfully", service.getById(id));
    }

    @PutMapping("/{id}")
    public ApiResponse<BuyerResponse> update(@PathVariable Long id, @Valid @RequestBody BuyerRequest request) {
        return ApiResponse.success("Buyer updated successfully", service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.success("Buyer deleted successfully");
    }

    @PatchMapping("/{id}/activate")
    public ApiResponse<BuyerResponse> activate(@PathVariable Long id) {
        return ApiResponse.success("Buyer activated successfully", service.activate(id));
    }

    @PatchMapping("/{id}/inactive")
    public ApiResponse<BuyerResponse> inactive(@PathVariable Long id) {
        return ApiResponse.success("Buyer marked as inactive successfully", service.inactive(id));
    }

    @PatchMapping("/{id}/suspend")
    public ApiResponse<BuyerResponse> suspend(@PathVariable Long id) {
        return ApiResponse.success("Buyer suspended successfully", service.suspend(id));
    }
}
