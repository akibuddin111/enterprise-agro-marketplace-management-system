package com.krishisheba.cart.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.cart.entity.Cart;
import com.krishisheba.cart.entity.CartItem;
import com.krishisheba.common.exception.ResourceNotFoundException;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class CartDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Cart> findCarts() {
        return entityManager.createQuery("select c from Cart c left join fetch c.company order by c.id desc", Cart.class).getResultList();
    }

    public Cart findCart(Long id) {
        List<Cart> items = entityManager.createQuery("select c from Cart c left join fetch c.company where c.id = :id", Cart.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Cart not found with id " + id);
        }
        return items.get(0);
    }

    public List<CartItem> findCartItems(Long cartId) {
        String jpql = "select i from CartItem i left join fetch i.cart left join fetch i.product left join fetch i.variant";
        if (cartId != null) {
            jpql += " where i.cart.id = :cartId";
        }
        jpql += " order by i.id desc";
        var query = entityManager.createQuery(jpql, CartItem.class);
        if (cartId != null) {
            query.setParameter("cartId", cartId);
        }
        return query.getResultList();
    }

    public CartItem findCartItem(Long id) {
        List<CartItem> items = entityManager.createQuery(
                "select i from CartItem i left join fetch i.cart left join fetch i.product left join fetch i.variant where i.id = :id",
                CartItem.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Cart item not found with id " + id);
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
