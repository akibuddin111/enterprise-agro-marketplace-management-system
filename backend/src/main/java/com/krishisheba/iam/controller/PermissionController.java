package com.krishisheba.iam.controller;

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
import com.krishisheba.iam.dto.PermissionMatrixResponse;
import com.krishisheba.iam.dto.PermissionRequest;
import com.krishisheba.iam.dto.PermissionResponse;
import com.krishisheba.iam.service.IamService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/permissions")
public class PermissionController {

    private final IamService iamService;

    public PermissionController(IamService iamService) {
        this.iamService = iamService;
    }

    @GetMapping
    public ApiResponse<List<PermissionResponse>> getAll() {
        return ApiResponse.success("Permission fetched successfully", iamService.getPermissions());
    }

    @GetMapping("/{id}")
    public ApiResponse<PermissionResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Permission fetched successfully", iamService.getPermission(id));
    }

    @GetMapping("/matrix")
    public ApiResponse<List<PermissionMatrixResponse>> getMatrix() {
        return ApiResponse.success("Permission matrix fetched successfully", iamService.getPermissionMatrix());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PermissionResponse> create(@Valid @RequestBody PermissionRequest request) {
        return ApiResponse.success("Permission created successfully", iamService.createPermission(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<PermissionResponse> update(@PathVariable Long id, @Valid @RequestBody PermissionRequest request) {
        return ApiResponse.success("Permission updated successfully", iamService.updatePermission(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        iamService.deletePermission(id);
        return ApiResponse.success("Permission deleted successfully");
    }
}
