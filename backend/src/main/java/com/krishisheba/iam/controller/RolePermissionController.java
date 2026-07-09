package com.krishisheba.iam.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.iam.dto.RolePermissionRequest;
import com.krishisheba.iam.dto.RolePermissionResponse;
import com.krishisheba.iam.service.IamService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/role-permissions")
public class RolePermissionController {

    private final IamService iamService;

    public RolePermissionController(IamService iamService) {
        this.iamService = iamService;
    }

    @GetMapping
    public ApiResponse<List<RolePermissionResponse>> getAll(
            @RequestParam(required = false) Long roleId,
            @RequestParam(required = false) Long permissionId) {
        return ApiResponse.success("Role permission fetched successfully",
                iamService.getRolePermissions(roleId, permissionId));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RolePermissionResponse> create(@Valid @RequestBody RolePermissionRequest request) {
        return ApiResponse.success("Role permission created successfully", iamService.createRolePermission(request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        iamService.deleteRolePermission(id);
        return ApiResponse.success("Role permission deleted successfully");
    }
}
