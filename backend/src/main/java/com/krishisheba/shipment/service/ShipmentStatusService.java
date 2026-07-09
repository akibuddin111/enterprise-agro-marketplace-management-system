package com.krishisheba.shipment.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishisheba.common.enums.ShipmentStatus;
import com.krishisheba.shipment.dao.ShipmentDao;
import com.krishisheba.shipment.entity.Shipment;
import com.krishisheba.shipment.entity.ShipmentStatusHistory;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Shipment Status Service - Manages shipment status transitions and workflows.
 *
 * <p>This service handles:
 * <ul>
 *   <li>Shipment status transitions (PENDING → READY_TO_PICK → PICKED → PACKED → DISPATCHED → IN_TRANSIT → DELIVERED)</li>
 *   <li>Delivery tracking and updates</li>
 *   <li>Return processing</li>
 *   <li>Cancellation management</li>
 * </ul>
 */
@Service
public class ShipmentStatusService {

    private static final Logger log = LoggerFactory.getLogger(ShipmentStatusService.class);

    private final ShipmentDao shipmentDao;

    public ShipmentStatusService(ShipmentDao shipmentDao) {
        this.shipmentDao = shipmentDao;
    }

    /**
     * Transitions a shipment through the status workflow.
     * Records the status change in history.
     *
     * @param shipmentId the shipment ID
     * @param newStatus the new status
     * @param remarks any notes about the change
     * @param changedBy who made the change
     * @return updated shipment
     */
    @Transactional
    public Shipment transitionStatus(Long shipmentId, ShipmentStatus newStatus, String remarks, String changedBy) {
        log.info("Transitioning shipment {} to status {} by {}", shipmentId, newStatus, changedBy);

        Shipment shipment = shipmentDao.findShipment(shipmentId);

        // Validate current status
        ShipmentStatus currentStatus = ShipmentStatus.valueOf(shipment.getShipmentStatus());
        if (!currentStatus.canTransitionTo(newStatus)) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Cannot transition shipment from %s to %s", currentStatus, newStatus)
            );
        }

        // Record old status
        String oldStatus = shipment.getShipmentStatus();

        // Update status
        shipment.setShipmentStatus(newStatus.name());

        // Update specific fields based on status
        switch (newStatus) {
            case DISPATCHED -> {
                if (shipment.getDispatchDate() == null) {
                    shipment.setDispatchDate(LocalDate.now());
                }
            }
            case IN_TRANSIT -> {
                if (shipment.getDispatchDate() == null) {
                    shipment.setDispatchDate(LocalDate.now());
                }
            }
            case DELIVERED -> {
                if (shipment.getDeliveredDate() == null) {
                    shipment.setDeliveredDate(LocalDate.now());
                }
                // Update estimated delivery date if not set
                if (shipment.getEstimatedDeliveryDate() == null) {
                    shipment.setEstimatedDeliveryDate(LocalDate.now());
                }
            }
        }

        shipmentDao.update(shipment);

        // Record status history
        recordStatusHistory(shipment, oldStatus, newStatus.name(), remarks, changedBy);

        log.info("Shipment {} transitioned from {} to {} by {}", shipmentId, oldStatus, newStatus, changedBy);
        return shipment;
    }

    /**
     * Marks a shipment as ready to pick.
     *
     * @param shipmentId the shipment ID
     * @param changedBy who made the change
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsReadyToPick(Long shipmentId, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.READY_TO_PICK,
            "Shipment is ready for warehouse picking", changedBy);
    }

    /**
     * Marks a shipment as picked.
     *
     * @param shipmentId the shipment ID
     * @param changedBy who made the change
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsPicked(Long shipmentId, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.PICKED,
            "Items picked from warehouse", changedBy);
    }

    /**
     * Marks a shipment as packed.
     *
     * @param shipmentId the shipment ID
     * @param changedBy who made the change
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsPacked(Long shipmentId, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.PACKED,
            "Shipment packed and ready for dispatch", changedBy);
    }

    /**
     * Dispatches a shipment.
     * Sets courier information and dispatch date.
     *
     * @param shipmentId the shipment ID
     * @param courierName the courier service name
     * @param trackingNumber the tracking number
     * @param estimatedDeliveryDate the estimated delivery date
     * @param changedBy who dispatched the shipment
     * @return updated shipment
     */
    @Transactional
    public Shipment dispatchShipment(Long shipmentId, String courierName, String trackingNumber,
                                     LocalDate estimatedDeliveryDate, String changedBy) {
        log.info("Dispatching shipment {} via courier {} by {}", shipmentId, courierName, changedBy);

        Shipment shipment = shipmentDao.findShipment(shipmentId);

        // Update shipment details
        shipment.setCourierName(courierName);
        shipment.setTrackingNumber(trackingNumber);
        shipment.setEstimatedDeliveryDate(estimatedDeliveryDate);

        shipmentDao.update(shipment);

        // Transition status
        return transitionStatus(shipmentId, ShipmentStatus.DISPATCHED,
            String.format("Dispatched via %s with tracking %s", courierName, trackingNumber), changedBy);
    }

    /**
     * Marks a shipment as in transit.
     *
     * @param shipmentId the shipment ID
     * @param changedBy who made the change
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsInTransit(Long shipmentId, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.IN_TRANSIT,
            "Package is in transit to delivery location", changedBy);
    }

    /**
     * Marks a shipment as out for delivery.
     *
     * @param shipmentId the shipment ID
     * @param changedBy who made the change
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsOutForDelivery(Long shipmentId, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.OUT_FOR_DELIVERY,
            "Package is out for delivery", changedBy);
    }

    /**
     * Marks a shipment as delivered.
     *
     * @param shipmentId the shipment ID
     * @param deliveryNotes any delivery notes
     * @param changedBy who confirmed delivery
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsDelivered(Long shipmentId, String deliveryNotes, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.DELIVERED,
            deliveryNotes != null ? deliveryNotes : "Package delivered successfully", changedBy);
    }

    /**
     * Marks a shipment as failed delivery.
     *
     * @param shipmentId the shipment ID
     * @param failureReason reason for delivery failure
     * @param changedBy who reported the failure
     * @return updated shipment
     */
    @Transactional
    public Shipment markAsFailedDelivery(Long shipmentId, String failureReason, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.FAILED_DELIVERY,
            String.format("Delivery failed: %s", failureReason), changedBy);
    }

    /**
     * Returns a shipment.
     *
     * @param shipmentId the shipment ID
     * @param returnReason reason for return
     * @param changedBy who processed the return
     * @return updated shipment
     */
    @Transactional
    public Shipment returnShipment(Long shipmentId, String returnReason, String changedBy) {
        return transitionStatus(shipmentId, ShipmentStatus.RETURNED,
            String.format("Package returned: %s", returnReason), changedBy);
    }

    /**
     * Cancels a shipment.
     * Only shipments in PENDING, READY_TO_PICK, PICKED, or PACKED status can be cancelled.
     *
     * @param shipmentId the shipment ID
     * @param cancellationReason reason for cancellation
     * @param changedBy who cancelled the shipment
     * @return updated shipment
     */
    @Transactional
    public Shipment cancelShipment(Long shipmentId, String cancellationReason, String changedBy) {
        log.info("Cancelling shipment {} by {} for reason: {}", shipmentId, changedBy, cancellationReason);

        Shipment shipment = shipmentDao.findShipment(shipmentId);

        // Validate current status
        ShipmentStatus currentStatus = ShipmentStatus.valueOf(shipment.getShipmentStatus());
        if (!currentStatus.canCancel()) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Cannot cancel shipment from status: %s", currentStatus)
            );
        }

        // Transition to CANCELLED
        return transitionStatus(shipmentId, ShipmentStatus.CANCELLED,
            String.format("Shipment cancelled: %s", cancellationReason), changedBy);
    }

    /**
     * Records status change history for a shipment.
     *
     * @param shipment the shipment
     * @param oldStatus the old status
     * @param newStatus the new status
     * @param remarks any notes about the change
     * @param changedBy who made the change
     */
    private void recordStatusHistory(Shipment shipment, String oldStatus, String newStatus, String remarks, String changedBy) {
        ShipmentStatusHistory history = new ShipmentStatusHistory();
        history.setShipment(shipment);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setRemarks(remarks);
        history.setChangedBy(changedBy != null ? changedBy : "SYSTEM");
        history.setChangedAt(java.time.LocalDateTime.now());

        shipmentDao.save(history);

        log.debug("Status history recorded for shipment {}: {} -> {}", shipment.getId(), oldStatus, newStatus);
    }

    /**
     * Gets shipments that are delayed (past estimated delivery date but not delivered).
     *
     * @return list of delayed shipments
     */
    @Transactional(readOnly = true)
    public List<Shipment> getDelayedShipments() {
        log.info("Fetching delayed shipments");

        List<Shipment> allShipments = shipmentDao.findShipments();
        LocalDate today = LocalDate.now();

        return allShipments.stream()
            .filter(shipment -> {
                // Include shipped/in-transit shipments
                ShipmentStatus status = ShipmentStatus.valueOf(shipment.getShipmentStatus());
                if (status != ShipmentStatus.DISPATCHED && status != ShipmentStatus.IN_TRANSIT &&
                    status != ShipmentStatus.OUT_FOR_DELIVERY) {
                    return false;
                }

                // Check if past estimated delivery date
                if (shipment.getEstimatedDeliveryDate() != null &&
                    shipment.getEstimatedDeliveryDate().isBefore(today)) {
                    return true;
                }

                return false;
            })
            .toList();
    }
}
