package com.krishisheba.payment.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.payment.entity.Payment;
import com.krishisheba.payment.entity.PaymentAllocation;
import com.krishisheba.payment.entity.PaymentMethod;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class PaymentDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<PaymentMethod> findPaymentMethods() {
        return entityManager.createQuery("select m from PaymentMethod m order by m.id asc", PaymentMethod.class).getResultList();
    }

    public PaymentMethod findPaymentMethod(Long id) {
        PaymentMethod method = entityManager.find(PaymentMethod.class, id);
        if (method == null) {
            throw new ResourceNotFoundException("Payment method not found with id " + id);
        }
        return method;
    }

    public List<Payment> findPayments() {
        return entityManager.createQuery(
                "select p from Payment p left join fetch p.invoice left join fetch p.company left join fetch p.vendor left join fetch p.paymentMethod order by p.id desc",
                Payment.class)
                .getResultList();
    }

    public List<Payment> findPaymentsByInvoiceId(Long invoiceId) {
        return entityManager.createQuery(
                "select p from Payment p left join fetch p.invoice left join fetch p.company left join fetch p.vendor left join fetch p.paymentMethod where p.invoice.id = :invoiceId order by p.id desc",
                Payment.class)
                .setParameter("invoiceId", invoiceId)
                .getResultList();
    }

    public Payment findPayment(Long id) {
        List<Payment> items = entityManager.createQuery(
                "select p from Payment p left join fetch p.invoice left join fetch p.company left join fetch p.vendor left join fetch p.paymentMethod where p.id = :id",
                Payment.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Payment not found with id " + id);
        }
        return items.get(0);
    }

    public List<PaymentAllocation> findAllocations() {
        return entityManager.createQuery(
                "select a from PaymentAllocation a left join fetch a.payment left join fetch a.invoice left join fetch a.company order by a.id desc",
                PaymentAllocation.class)
                .getResultList();
    }

    public PaymentAllocation findAllocation(Long id) {
        List<PaymentAllocation> items = entityManager.createQuery(
                "select a from PaymentAllocation a left join fetch a.payment left join fetch a.invoice left join fetch a.company where a.id = :id",
                PaymentAllocation.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Payment allocation not found with id " + id);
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
}
