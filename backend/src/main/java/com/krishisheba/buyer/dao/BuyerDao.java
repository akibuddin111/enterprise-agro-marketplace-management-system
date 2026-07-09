package com.krishisheba.buyer.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.buyer.entity.Buyer;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class BuyerDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Buyer> findAll() {
        return entityManager.createQuery("select b from Buyer b order by b.id desc", Buyer.class).getResultList();
    }

    public Buyer findById(Long id) {
        Buyer buyer = entityManager.find(Buyer.class, id);
        if (buyer == null) {
            throw new ResourceNotFoundException("Buyer not found with id " + id);
        }
        return buyer;
    }

    @Transactional
    public Buyer save(Buyer buyer) {
        entityManager.persist(buyer);
        return buyer;
    }

    @Transactional
    public Buyer update(Buyer buyer) {
        return entityManager.merge(buyer);
    }

    @Transactional
    public void delete(Buyer buyer) {
        entityManager.remove(entityManager.contains(buyer) ? buyer : entityManager.merge(buyer));
    }

    public Buyer findByBuyerCode(String buyerCode) {
        List<Buyer> buyers = entityManager.createQuery("select b from Buyer b where b.buyerCode = :buyerCode", Buyer.class)
                .setParameter("buyerCode", buyerCode)
                .getResultList();
        return buyers.isEmpty() ? null : buyers.get(0);
    }

    public Buyer findByEmail(String email) {
        List<Buyer> buyers = entityManager.createQuery("select b from Buyer b where b.email = :email", Buyer.class)
                .setParameter("email", email)
                .getResultList();
        return buyers.isEmpty() ? null : buyers.get(0);
    }
}
