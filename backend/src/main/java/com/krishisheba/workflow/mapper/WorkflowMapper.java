package com.krishisheba.workflow.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.workflow.dto.ApprovalRequest;
import com.krishisheba.workflow.dto.ApprovalResponse;
import com.krishisheba.workflow.entity.Approval;

@Component
public class WorkflowMapper {

    public Approval toApproval(ApprovalRequest request) {
        Approval approval = new Approval();
        updateApproval(approval, request);
        return approval;
    }

    public void updateApproval(Approval approval, ApprovalRequest request) {
        approval.setApprovalCode(valueOrCurrent(request.approvalCode(), approval.getApprovalCode()));
        approval.setEntityType(request.entityType());
        approval.setEntityId(request.entityId());
        approval.setEntityCode(request.entityCode());
        approval.setRequestedBy(request.requestedBy());
        approval.setApprovalLevel(request.approvalLevel());
        approval.setApprovalStatus(valueOrDefault(request.approvalStatus(), approval.getApprovalStatus(), "PENDING"));
        approval.setRemarks(request.remarks());
        approval.setActionBy(request.actionBy());
        approval.setActionAt(request.actionAt());
    }

    public ApprovalResponse toResponse(Approval approval) {
        return new ApprovalResponse(
                approval.getId(),
                approval.getApprovalCode(),
                approval.getEntityType(),
                approval.getEntityId(),
                approval.getEntityCode(),
                approval.getRequestedBy(),
                approval.getApprovalLevel(),
                approval.getApprovalStatus(),
                approval.getRemarks(),
                approval.getActionBy(),
                approval.getActionAt(),
                approval.getCreatedAt(),
                approval.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String current, String fallback) {
        if (value != null && !value.isBlank()) {
            return value;
        }
        if (current != null && !current.isBlank()) {
            return current;
        }
        return fallback;
    }
}
