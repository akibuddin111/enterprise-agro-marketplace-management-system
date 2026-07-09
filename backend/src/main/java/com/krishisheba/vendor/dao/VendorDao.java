package com.krishisheba.vendor.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.vendor.entity.Vendor;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class VendorDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Vendor> findAll() {
        return entityManager.createQuery("select v from Vendor v left join fetch v.company order by v.id desc", Vendor.class).getResultList();
    }

    public Vendor findById(Long id) {
        List<Vendor> vendors = entityManager.createQuery("select v from Vendor v left join fetch v.company where v.id = :id", Vendor.class)
                .setParameter("id", id)
                .getResultList();
        if (vendors.isEmpty()) {
            throw new ResourceNotFoundException("Vendor not found with id " + id);
        }
        return vendors.get(0);
    }

    @Transactional
    public Vendor save(Vendor vendor) {
        entityManager.persist(vendor);
        return vendor;
    }

    @Transactional
    public Vendor update(Vendor vendor) {
        return entityManager.merge(vendor);
    }

    @Transactional
    public void delete(Vendor vendor) {
        entityManager.remove(entityManager.contains(vendor) ? vendor : entityManager.merge(vendor));
    }
}
