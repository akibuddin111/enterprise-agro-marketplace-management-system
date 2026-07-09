package com.krishisheba.workflow.controller;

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
import com.krishisheba.workflow.dto.ApprovalRequest;
import com.krishisheba.workflow.dto.ApprovalResponse;
import com.krishisheba.workflow.service.WorkflowService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/approvals")
public class ApprovalController {

    private final WorkflowService service;

    public ApprovalController(WorkflowService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<ApprovalResponse>> getAll() {
        return ApiResponse.success("Approval fetched successfully", service.getApprovals());
    }

    @GetMapping("/{id}")
    public ApiResponse<ApprovalResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Approval fetched successfully", service.getApproval(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ApprovalResponse> create(@Valid @RequestBody ApprovalRequest request) {
        return ApiResponse.success("Approval created successfully", service.createApproval(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<ApprovalResponse> update(@PathVariable Long id, @Valid @RequestBody ApprovalRequest request) {
        return ApiResponse.success("Approval updated successfully", service.updateApproval(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteApproval(id);
        return ApiResponse.success("Approval deleted successfully");
    }
}
