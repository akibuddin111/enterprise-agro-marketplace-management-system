package com.krishisheba.invoice.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.invoice.entity.InvoiceItem;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class InvoiceDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Invoice> findInvoices() {
        return entityManager.createQuery(
                "select i from Invoice i left join fetch i.order left join fetch i.company order by i.id desc",
                Invoice.class)
                .getResultList();
    }

    public Invoice findInvoice(Long id) {
        List<Invoice> items = entityManager.createQuery(
                "select i from Invoice i left join fetch i.order left join fetch i.company where i.id = :id",
                Invoice.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Invoice not found with id " + id);
        }
        return items.get(0);
    }

    public List<InvoiceItem> findInvoiceItems(Long invoiceId) {
        String jpql = "select i from InvoiceItem i left join fetch i.invoice inv left join fetch inv.order left join fetch i.product left join fetch i.variant";
        if (invoiceId != null) {
            jpql += " where inv.id = :invoiceId";
        }
        jpql += " order by i.id desc";
        var query = entityManager.createQuery(jpql, InvoiceItem.class);
        if (invoiceId != null) {
            query.setParameter("invoiceId", invoiceId);
        }
        return query.getResultList();
    }

    public InvoiceItem findInvoiceItem(Long id) {
        List<InvoiceItem> items = entityManager.createQuery(
                "select i from InvoiceItem i left join fetch i.invoice inv left join fetch inv.order left join fetch i.product left join fetch i.variant where i.id = :id",
                InvoiceItem.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Invoice item not found with id " + id);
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
    public void deleteInvoiceItemsByInvoiceId(Long invoiceId) {
        entityManager.createQuery("delete from InvoiceItem i where i.invoice.id = :invoiceId")
                .setParameter("invoiceId", invoiceId)
                .executeUpdate();
    }

    public Invoice findByOrderId(Long orderId) {
        List<Invoice> items = entityManager.createQuery(
                "select i from Invoice i where i.order.id = :orderId",
                Invoice.class)
                .setParameter("orderId", orderId)
                .getResultList();
        return items.isEmpty() ? null : items.get(0);
    }
}
