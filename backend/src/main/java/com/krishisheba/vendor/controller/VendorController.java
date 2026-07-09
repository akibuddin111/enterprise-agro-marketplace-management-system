package com.krishisheba.vendor.controller;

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
import com.krishisheba.vendor.dto.VendorRequest;
import com.krishisheba.vendor.dto.VendorResponse;
import com.krishisheba.vendor.service.VendorService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/vendors")
public class VendorController {

    private final VendorService service;

    public VendorController(VendorService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<VendorResponse>> getAll(WebRequest request) {
        Map<String, String> filters = request.getParameterMap().entrySet().stream()
                .collect(Collectors.toMap(Map.Entry::getKey, entry -> entry.getValue()[0]));
        return ApiResponse.success("Vendor fetched successfully", service.getAll(filters));
    }

    @GetMapping("/{id}")
    public ApiResponse<VendorResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Vendor fetched successfully", service.getById(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<VendorResponse> create(@Valid @RequestBody VendorRequest request) {
        return ApiResponse.success("Vendor created successfully", service.create(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<VendorResponse> update(@PathVariable Long id, @Valid @RequestBody VendorRequest request) {
        return ApiResponse.success("Vendor updated successfully", service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.success("Vendor deleted successfully");
    }

    @PostMapping("/{id}/approve")
    public ApiResponse<VendorResponse> approve(@PathVariable Long id) {
        return ApiResponse.success("Vendor approved successfully", service.approve(id));
    }

    @PostMapping("/{id}/reject")
    public ApiResponse<VendorResponse> reject(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        return ApiResponse.success("Vendor rejected successfully", service.reject(id, body == null ? null : body.get("reason")));
    }

    @PostMapping("/{id}/suspend")
    public ApiResponse<VendorResponse> suspend(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body) {
        return ApiResponse.success("Vendor suspended successfully", service.suspend(id, body == null ? null : body.get("reason")));
    }

    @PostMapping("/{id}/restore")
    public ApiResponse<VendorResponse> restore(@PathVariable Long id) {
        return ApiResponse.success("Vendor restored successfully", service.restore(id));
    }
}
