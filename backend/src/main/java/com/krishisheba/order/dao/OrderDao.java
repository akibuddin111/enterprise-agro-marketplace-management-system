package com.krishisheba.order.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;
import com.krishisheba.order.entity.OrderStatusHistory;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class OrderDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Order> findOrders() {
        return entityManager.createQuery(
                "select o from SalesOrder o left join fetch o.company left join fetch o.quotation order by o.id desc",
                Order.class)
                .getResultList();
    }

    public Order findOrder(Long id) {
        List<Order> items = entityManager.createQuery(
                "select o from SalesOrder o left join fetch o.company left join fetch o.quotation where o.id = :id",
                Order.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Order not found with id " + id);
        }
        return items.get(0);
    }

    public List<OrderItem> findOrderItems(Long orderId) {
        String jpql = "select i from OrderItem i left join fetch i.order o left join fetch o.company left join fetch i.product left join fetch i.variant";
        if (orderId != null) {
            jpql += " where o.id = :orderId";
        }
        jpql += " order by i.id desc";
        var query = entityManager.createQuery(jpql, OrderItem.class);
        if (orderId != null) {
            query.setParameter("orderId", orderId);
        }
        return query.getResultList();
    }

    public OrderItem findOrderItem(Long id) {
        List<OrderItem> items = entityManager.createQuery(
                "select i from OrderItem i left join fetch i.order o left join fetch o.company left join fetch i.product left join fetch i.variant where i.id = :id",
                OrderItem.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Order item not found with id " + id);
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
    public void deleteOrderItemsByOrderId(Long orderId) {
        entityManager.createQuery("delete from OrderItem i where i.order.id = :orderId")
                .setParameter("orderId", orderId)
                .executeUpdate();
    }

    public List<OrderStatusHistory> findOrderStatusHistory(Long orderId) {
        return entityManager.createQuery(
                "select h from OrderStatusHistory h left join fetch h.order where h.order.id = :orderId order by h.changedAt asc, h.id asc",
                OrderStatusHistory.class)
                .setParameter("orderId", orderId)
                .getResultList();
    }

    @Transactional
    public void deleteOrderStatusHistoryByOrderId(Long orderId) {
        entityManager.createQuery("delete from OrderStatusHistory h where h.order.id = :orderId")
                .setParameter("orderId", orderId)
                .executeUpdate();
    }
}
