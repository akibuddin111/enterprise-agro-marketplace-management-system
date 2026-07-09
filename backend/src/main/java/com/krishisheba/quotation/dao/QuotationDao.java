package com.krishisheba.quotation.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.quotation.entity.Quotation;
import com.krishisheba.quotation.entity.QuotationItem;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class QuotationDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Quotation> findQuotations() {
        return entityManager.createQuery(
                "select q from Quotation q left join fetch q.company order by q.id desc",
                Quotation.class)
                .getResultList();
    }

    public Quotation findQuotation(Long id) {
        List<Quotation> items = entityManager.createQuery(
                "select q from Quotation q left join fetch q.company where q.id = :id",
                Quotation.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Quotation not found with id " + id);
        }
        return items.get(0);
    }

    public List<QuotationItem> findQuotationItems(Long quotationId) {
        String jpql = "select i from QuotationItem i left join fetch i.quotation q left join fetch q.company left join fetch i.variant";
        if (quotationId != null) {
            jpql += " where q.id = :quotationId";
        }
        jpql += " order by i.id desc";
        var query = entityManager.createQuery(jpql, QuotationItem.class);
        if (quotationId != null) {
            query.setParameter("quotationId", quotationId);
        }
        return query.getResultList();
    }

    public QuotationItem findQuotationItem(Long id) {
        List<QuotationItem> items = entityManager.createQuery(
                "select i from QuotationItem i left join fetch i.quotation q left join fetch q.company left join fetch i.variant where i.id = :id",
                QuotationItem.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Quotation item not found with id " + id);
        }
        return items.get(0);
    }

    @Transactional
    public <T> T save(T entity) {
        entityManager.persist(entity);
        return entity;
    }

    @Transactional
    public <T> T update(T entity) {
        return entityManager.merge(entity);
    }

    @Transactional
    public void delete(Object entity) {
        entityManager.remove(entityManager.contains(entity) ? entity : entityManager.merge(entity));
    }

    @Transactional
    public void deleteQuotationItemsByQuotationId(Long quotationId) {
        entityManager.createQuery("delete from QuotationItem i where i.quotation.id = :quotationId")
                .setParameter("quotationId", quotationId)
                .executeUpdate();
    }
}
