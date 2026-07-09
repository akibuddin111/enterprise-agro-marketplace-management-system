package com.krishisheba.shipment.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.krishisheba.common.enums.ShipmentStatus;
import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.shipment.dao.ShipmentDao;
import com.krishisheba.shipment.dto.ShipmentResponse;
import com.krishisheba.shipment.entity.Shipment;
import com.krishisheba.shipment.mapper.ShipmentMapper;
import com.krishisheba.shipment.service.ShipmentStatusService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Shipment Status Controller - Manages shipment status transitions.
 *
 * <p>This controller provides endpoints for:
 * <ul>
 *   <li>Shipment status workflow (PICK → PACK → DISPATCH → TRANSIT → DELIVER)</li>
 *   <li>Delivery tracking and updates</li>
 *   <li>Return and cancellation processing</li>
 *   <li>Delayed shipment monitoring</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/shipments")
public class ShipmentStatusController {

    private static final Logger log = LoggerFactory.getLogger(ShipmentStatusController.class);

    private final ShipmentStatusService shipmentStatusService;
    private final ShipmentMapper shipmentMapper;
    private final ShipmentDao shipmentDao;

    public ShipmentStatusController(ShipmentStatusService shipmentStatusService, ShipmentMapper shipmentMapper, ShipmentDao shipmentDao) {
        this.shipmentStatusService = shipmentStatusService;
        this.shipmentMapper = shipmentMapper;
        this.shipmentDao = shipmentDao;
    }

    /**
     * Marks a shipment as ready to pick.
     * POST /api/shipments/{id}/ready-to-pick
     *
     * @param id the shipment ID
     * @return updated shipment response
     */
    @PostMapping("/{id}/ready-to-pick")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsReadyToPick(@PathVariable Long id) {
        log.info("API: Marking shipment {} as ready to pick", id);
        Shipment shipment = shipmentStatusService.markAsReadyToPick(id, "API_USER");
        return toResponse(shipment);
    }

    /**
     * Marks a shipment as picked.
     * POST /api/shipments/{id}/pick
     *
     * @param id the shipment ID
     * @return updated shipment response
     */
    @PostMapping("/{id}/pick")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsPicked(@PathVariable Long id) {
        log.info("API: Marking shipment {} as picked", id);
        Shipment shipment = shipmentStatusService.markAsPicked(id, "API_USER");
        return toResponse(shipment);
    }

    /**
     * Marks a shipment as packed.
     * POST /api/shipments/{id}/pack
     *
     * @param id the shipment ID
     * @return updated shipment response
     */
    @PostMapping("/{id}/pack")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsPacked(@PathVariable Long id) {
        log.info("API: Marking shipment {} as packed", id);
        Shipment shipment = shipmentStatusService.markAsPacked(id, "API_USER");
        return toResponse(shipment);
    }

    /**
     * Dispatches a shipment.
     * POST /api/shipments/{id}/dispatch
     *
     * @param id the shipment ID
     * @param request dispatch request with courier details
     * @return updated shipment response
     */
    @PostMapping("/{id}/dispatch")
    public ResponseEntity<ApiResponse<ShipmentResponse>> dispatchShipment(
        @PathVariable Long id,
        @RequestBody DispatchRequest request
    ) {
        log.info("API: Dispatching shipment {} via courier {}", id, request.courierName());
        Shipment shipment = shipmentStatusService.dispatchShipment(
            id,
            request.courierName(),
            request.trackingNumber(),
            request.estimatedDeliveryDate(),
            "API_USER"
        );
        return toResponse(shipment);
    }

    /**
     * Marks a shipment as in transit.
     * POST /api/shipments/{id}/in-transit
     *
     * @param id the shipment ID
     * @return updated shipment response
     */
    @PostMapping("/{id}/in-transit")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsInTransit(@PathVariable Long id) {
        log.info("API: Marking shipment {} as in transit", id);
        Shipment shipment = shipmentStatusService.markAsInTransit(id, "API_USER");
        return toResponse(shipment);
    }

    /**
     * Marks a shipment as out for delivery.
     * POST /api/shipments/{id}/out-for-delivery
     *
     * @param id the shipment ID
     * @return updated shipment response
     */
    @PostMapping("/{id}/out-for-delivery")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsOutForDelivery(@PathVariable Long id) {
        log.info("API: Marking shipment {} as out for delivery", id);
        Shipment shipment = shipmentStatusService.markAsOutForDelivery(id, "API_USER");
        return toResponse(shipment);
    }

    /**
     * Marks a shipment as delivered.
     * POST /api/shipments/{id}/deliver
     *
     * @param id the shipment ID
     * @param request delivery request with notes
     * @return updated shipment response
     */
    @PostMapping("/{id}/deliver")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsDelivered(
        @PathVariable Long id,
        @RequestBody DeliveryRequest request
    ) {
        log.info("API: Marking shipment {} as delivered", id);
        Shipment shipment = shipmentStatusService.markAsDelivered(id, request.deliveryNotes(), "API_USER");
        return toResponse(shipment);
    }

    /**
     * Reports failed delivery.
     * POST /api/shipments/{id}/failed-delivery
     *
     * @param id the shipment ID
     * @param request failed delivery request with reason
     * @return updated shipment response
     */
    @PostMapping("/{id}/failed-delivery")
    public ResponseEntity<ApiResponse<ShipmentResponse>> markAsFailedDelivery(
        @PathVariable Long id,
        @RequestBody FailedDeliveryRequest request
    ) {
        log.info("API: Reporting failed delivery for shipment {}", id);
        Shipment shipment = shipmentStatusService.markAsFailedDelivery(id, request.failureReason(), "API_USER");
        return toResponse(shipment);
    }

    /**
     * Returns a shipment.
     * POST /api/shipments/{id}/return
     *
     * @param id the shipment ID
     * @param request return request with reason
     * @return updated shipment response
     */
    @PostMapping("/{id}/return")
    public ResponseEntity<ApiResponse<ShipmentResponse>> returnShipment(
        @PathVariable Long id,
        @RequestBody ReturnRequest request
    ) {
        log.info("API: Returning shipment {}", id);
        Shipment shipment = shipmentStatusService.returnShipment(id, request.returnReason(), "API_USER");
        return toResponse(shipment);
    }

    /**
     * Cancels a shipment.
     * POST /api/shipments/{id}/cancel
     *
     * @param id the shipment ID
     * @param request cancellation request with reason
     * @return updated shipment response
     */
    @PostMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<ShipmentResponse>> cancelShipment(
        @PathVariable Long id,
        @RequestBody CancellationRequest request
    ) {
        log.info("API: Cancelling shipment {} for reason: {}", id, request.cancellationReason());
        Shipment shipment = shipmentStatusService.cancelShipment(id, request.cancellationReason(), "API_USER");
        return toResponse(shipment);
    }

    /**
     * Gets delayed shipments.
     * GET /api/shipments/delayed
     *
     * @return list of delayed shipments
     */
    @GetMapping("/delayed")
    public ResponseEntity<ApiResponse<List<ShipmentResponse>>> getDelayedShipments() {
        log.info("API: Fetching delayed shipments");
        List<Shipment> shipments = shipmentStatusService.getDelayedShipments();
        List<ShipmentResponse> responses = shipments.stream()
            .map(this::toShipmentResponse)
            .toList();
        return ResponseEntity.ok(ApiResponse.success("Delayed shipments fetched successfully", responses));
    }

    /**
     * Generic status transition endpoint.
     * POST /api/shipments/{id}/transition
     *
     * @param id the shipment ID
     * @param request transition request with target status
     * @return updated shipment response
     */
    @PostMapping("/{id}/transition")
    public ResponseEntity<ApiResponse<ShipmentResponse>> transitionStatus(
        @PathVariable Long id,
        @RequestBody StatusTransitionRequest request
    ) {
        log.info("API: Transitioning shipment {} to status {}", id, request.newStatus());
        Shipment shipment = shipmentStatusService.transitionStatus(
            id,
            ShipmentStatus.valueOf(request.newStatus()),
            request.remarks(),
            "API_USER"
        );
        return toResponse(shipment);
    }

    private ResponseEntity<ApiResponse<ShipmentResponse>> toResponse(Shipment shipment) {
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", toShipmentResponse(shipment)));
    }

    private ShipmentResponse toShipmentResponse(Shipment shipment) {
        // Fetch items and tracking history for the shipment
        List<com.krishisheba.shipment.entity.ShipmentItem> items =
            shipmentDao.findShipmentItems(shipment.getId());
        List<com.krishisheba.shipment.entity.ShipmentStatusHistory> trackingHistory =
            shipmentDao.findShipmentTrackingHistory(shipment.getId());

        return shipmentMapper.toResponse(shipment, items, trackingHistory);
    }

    /**
     * Request DTO for dispatch operations.
     */
    public record DispatchRequest(
        String courierName,
        String trackingNumber,
        LocalDate estimatedDeliveryDate
    ) {}

    /**
     * Request DTO for delivery confirmation.
     */
    public record DeliveryRequest(
        String deliveryNotes
    ) {}

    /**
     * Request DTO for failed delivery reporting.
     */
    public record FailedDeliveryRequest(
        String failureReason
    ) {}

    /**
     * Request DTO for return operations.
     */
    public record ReturnRequest(
        String returnReason
    ) {}

    /**
     * Request DTO for cancellation operations.
     */
    public record CancellationRequest(
        String cancellationReason
    ) {}

    /**
     * Request DTO for generic status transitions.
     */
    public record StatusTransitionRequest(
        String newStatus,
        String remarks
    ) {}
}
