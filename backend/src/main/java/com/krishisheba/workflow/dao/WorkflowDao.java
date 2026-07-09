package com.krishisheba.workflow.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.workflow.entity.Approval;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class WorkflowDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Approval> findApprovals() {
        return entityManager.createQuery("select a from Approval a order by a.id desc", Approval.class).getResultList();
    }

    public Approval findApproval(Long id) {
        Approval approval = entityManager.find(Approval.class, id);
        if (approval == null) {
            throw new ResourceNotFoundException("Approval not found with id " + id);
        }
        return approval;
    }

    @Transactional
    public Approval save(Approval approval) {
        entityManager.persist(approval);
        return approval;
    }

    @Transactional
    public Approval update(Approval approval) {
        return entityManager.merge(approval);
    }

    @Transactional
    public void delete(Approval approval) {
        entityManager.remove(entityManager.contains(approval) ? approval : entityManager.merge(approval));
    }
}
