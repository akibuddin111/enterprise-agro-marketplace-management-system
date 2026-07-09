package com.krishisheba.workflow.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.workflow.dao.WorkflowDao;
import com.krishisheba.workflow.dto.ApprovalRequest;
import com.krishisheba.workflow.dto.ApprovalResponse;
import com.krishisheba.workflow.entity.Approval;
import com.krishisheba.workflow.mapper.WorkflowMapper;

@Service
public class WorkflowService {

    private final WorkflowDao workflowDao;
    private final WorkflowMapper mapper;

    public WorkflowService(WorkflowDao workflowDao, WorkflowMapper mapper) {
        this.workflowDao = workflowDao;
        this.mapper = mapper;
    }

    public List<ApprovalResponse> getApprovals() {
        return workflowDao.findApprovals().stream().map(mapper::toResponse).toList();
    }

    public ApprovalResponse getApproval(Long id) {
        return mapper.toResponse(workflowDao.findApproval(id));
    }

    public ApprovalResponse createApproval(ApprovalRequest request) {
        return mapper.toResponse(workflowDao.save(mapper.toApproval(request)));
    }

    public ApprovalResponse updateApproval(Long id, ApprovalRequest request) {
        Approval approval = workflowDao.findApproval(id);
        mapper.updateApproval(approval, request);
        workflowDao.update(approval);
        return mapper.toResponse(approval);
    }

    public void deleteApproval(Long id) {
        workflowDao.delete(workflowDao.findApproval(id));
    }
}
