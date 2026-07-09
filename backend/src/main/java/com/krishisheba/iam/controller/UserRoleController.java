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
import com.krishisheba.iam.dto.UserRoleRequest;
import com.krishisheba.iam.dto.UserRoleResponse;
import com.krishisheba.iam.service.IamService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/user-roles")
public class UserRoleController {

    private final IamService iamService;

    public UserRoleController(IamService iamService) {
        this.iamService = iamService;
    }

    @GetMapping
    public ApiResponse<List<UserRoleResponse>> getAll(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) Long roleId) {
        return ApiResponse.success("User role fetched successfully", iamService.getUserRoles(userId, roleId));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<UserRoleResponse> create(@Valid @RequestBody UserRoleRequest request) {
        return ApiResponse.success("User role created successfully", iamService.createUserRole(request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        iamService.deleteUserRole(id);
        return ApiResponse.success("User role deleted successfully");
    }
}
