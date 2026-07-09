package com.krishisheba.inventory.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.inventory.entity.InventoryLevel;
import com.krishisheba.inventory.entity.InventoryTransaction;
import com.krishisheba.inventory.entity.Warehouse;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class InventoryDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Warehouse> findWarehouses() {
        return entityManager.createQuery("select w from Warehouse w left join fetch w.company order by w.id desc", Warehouse.class).getResultList();
    }

    public Warehouse findWarehouse(Long id) {
        List<Warehouse> items = entityManager.createQuery("select w from Warehouse w left join fetch w.company where w.id = :id", Warehouse.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Warehouse not found with id " + id);
        }
        return items.get(0);
    }

    public List<InventoryLevel> findInventoryLevels() {
        return entityManager.createQuery(
                "select l from InventoryLevel l left join fetch l.product left join fetch l.productVariant left join fetch l.warehouse order by l.id desc",
                InventoryLevel.class).getResultList();
    }

    public InventoryLevel findInventoryLevel(Long id) {
        List<InventoryLevel> items = entityManager.createQuery(
                "select l from InventoryLevel l left join fetch l.product left join fetch l.productVariant left join fetch l.warehouse where l.id = :id",
                InventoryLevel.class).setParameter("id", id).getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Inventory level not found with id " + id);
        }
        return items.get(0);
    }

    public List<InventoryTransaction> findInventoryTransactions() {
        return entityManager.createQuery(
                "select t from InventoryTransaction t left join fetch t.product left join fetch t.productVariant left join fetch t.warehouse order by t.id desc",
                InventoryTransaction.class).getResultList();
    }

    public InventoryTransaction findInventoryTransaction(Long id) {
        List<InventoryTransaction> items = entityManager.createQuery(
                "select t from InventoryTransaction t left join fetch t.product left join fetch t.productVariant left join fetch t.warehouse where t.id = :id",
                InventoryTransaction.class).setParameter("id", id).getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Inventory transaction not found with id " + id);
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
