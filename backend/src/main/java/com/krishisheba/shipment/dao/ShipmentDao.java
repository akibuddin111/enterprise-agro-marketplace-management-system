package com.krishisheba.shipment.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.shipment.entity.Shipment;
import com.krishisheba.shipment.entity.ShipmentItem;
import com.krishisheba.shipment.entity.ShipmentStatusHistory;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class ShipmentDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Shipment> findShipments() {
        return entityManager.createQuery(
                "select s from Shipment s left join fetch s.order left join fetch s.vendor left join fetch s.warehouse left join fetch s.company order by s.id desc",
                Shipment.class)
                .getResultList();
    }

    public Shipment findShipment(Long id) {
        List<Shipment> items = entityManager.createQuery(
                "select s from Shipment s left join fetch s.order left join fetch s.vendor left join fetch s.warehouse left join fetch s.company where s.id = :id",
                Shipment.class)
                .setParameter("id", id)
                .getResultList();
        if (items.isEmpty()) {
            throw new ResourceNotFoundException("Shipment not found with id " + id);
        }
        return items.get(0);
    }

    public List<ShipmentItem> findShipmentItems(Long shipmentId) {
        return entityManager.createQuery(
                "select i from ShipmentItem i left join fetch i.orderItem left join fetch i.productVariant where i.shipment.id = :shipmentId order by i.id asc",
                ShipmentItem.class)
                .setParameter("shipmentId", shipmentId)
                .getResultList();
    }

    public List<ShipmentStatusHistory> findShipmentTrackingHistory(Long shipmentId) {
        return entityManager.createQuery(
                "select h from ShipmentStatusHistory h where h.shipment.id = :shipmentId order by h.changedAt asc, h.id asc",
                ShipmentStatusHistory.class)
                .setParameter("shipmentId", shipmentId)
                .getResultList();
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
    public void deleteShipmentItems(Long shipmentId) {
        entityManager.createQuery("delete from ShipmentItem i where i.shipment.id = :shipmentId")
                .setParameter("shipmentId", shipmentId)
                .executeUpdate();
    }

    @Transactional
    public void deleteShipmentTrackingHistory(Long shipmentId) {
        entityManager.createQuery("delete from ShipmentStatusHistory h where h.shipment.id = :shipmentId")
                .setParameter("shipmentId", shipmentId)
                .executeUpdate();
    }
}
