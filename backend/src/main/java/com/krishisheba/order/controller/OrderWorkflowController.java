package com.krishisheba.order.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.krishisheba.cart.dto.CartValidationResult;
import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.order.dto.CancellationRequest;
import com.krishisheba.order.dto.CheckoutRequest;
import com.krishisheba.order.dto.CheckoutResponse;
import com.krishisheba.order.dto.OrderDetailsResponse;
import com.krishisheba.order.dto.OrderResponse;
import com.krishisheba.order.dto.OrderStatusHistoryResponse;
import com.krishisheba.order.service.OrderWorkflowService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Order Workflow Controller - Exposes workflow orchestration endpoints.
 *
 * <p>This controller provides REST endpoints for business workflows that span multiple modules:
 * <ul>
 *   <li>Cart validation and checkout</li>
 *   <li>Order confirmation and processing</li>
 *   <li>Order cancellation</li>
 *   <li>Status management</li>
 * </ul>
 *
 * <p>All operations are transactional and ensure data consistency across the system.
 */
@RestController
@RequestMapping("/api/order-workflow")
public class OrderWorkflowController {

    private static final Logger log = LoggerFactory.getLogger(OrderWorkflowController.class);
    private final OrderWorkflowService orderWorkflowService;

    public OrderWorkflowController(OrderWorkflowService orderWorkflowService) {
        this.orderWorkflowService = orderWorkflowService;
    }

    /**
     * Validates a cart before checkout.
     * Checks inventory availability, product status, and pricing.
     *
     * @param cartId the cart ID to validate
     * @return validation result with errors, warnings, and item details
     */
    @GetMapping("/validate-cart/{cartId}")
    public ResponseEntity<ApiResponse<CartValidationResult>> validateCart(
        @PathVariable Long cartId
    ) {
        log.info("API: Validating cart with id: {}", cartId);
        CartValidationResult result = orderWorkflowService.validateCart(cartId);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Converts a cart into an order (Checkout).
     * Validates cart, creates order, reserves inventory, and clears cart.
     *
     * @param cartId the cart ID to checkout
     * @param request checkout request with shipping details
     * @return checkout response with created order and any warnings
     */
    @PostMapping("/checkout/{cartId}")
    public ResponseEntity<ApiResponse<CheckoutResponse>> checkoutCart(
        @PathVariable Long cartId,
        @RequestBody CheckoutRequest request
    ) {
        log.info("API: Checkout for cart id: {}", cartId);
        CheckoutResponse result = orderWorkflowService.checkoutCart(cartId, request);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Confirms an order.
     * Updates order status, commits inventory, generates invoice, and creates shipment.
     *
     * @param orderId the order ID to confirm
     * @return updated order response
     */
    @PostMapping("/confirm/{orderId}")
    public ResponseEntity<ApiResponse<OrderResponse>> confirmOrder(
        @PathVariable Long orderId
    ) {
        log.info("API: Confirming order with id: {}", orderId);
        OrderResponse result = orderWorkflowService.confirmOrder(orderId);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Cancels an order.
     * Updates order status and releases inventory reservations.
     *
     * @param orderId the order ID to cancel
     * @param request cancellation request with reason
     * @return updated order response
     */
    @PostMapping("/cancel/{orderId}")
    public ResponseEntity<ApiResponse<OrderResponse>> cancelOrder(
        @PathVariable Long orderId,
        @RequestBody CancellationRequest request
    ) {
        log.info("API: Cancelling order with id: {}, reason: {}", orderId, request.reason());
        OrderResponse result = orderWorkflowService.cancelOrder(orderId, request);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Gets order status information.
     *
     * @param orderId the order ID
     * @return order response with current status
     */
    @GetMapping("/status/{orderId}")
    public ResponseEntity<ApiResponse<OrderResponse>> getOrderStatus(
        @PathVariable Long orderId
    ) {
        log.info("API: Getting status for order id: {}", orderId);
        OrderResponse result = orderWorkflowService.getOrderStatus(orderId);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Gets order status history.
     *
     * @param orderId the order ID
     * @return list of status history entries
     */
    @GetMapping("/status-history/{orderId}")
    public ResponseEntity<ApiResponse<List<OrderStatusHistoryResponse>>> getOrderStatusHistory(
        @PathVariable Long orderId
    ) {
        log.info("API: Getting status history for order id: {}", orderId);
        List<OrderStatusHistoryResponse> result = orderWorkflowService.getOrderStatusHistory(orderId);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Gets comprehensive order details.
     * Includes order info, invoice, shipment, inventory transactions, and status history.
     *
     * @param orderId the order ID
     * @return comprehensive order details
     */
    @GetMapping("/details/{orderId}")
    public ResponseEntity<ApiResponse<OrderDetailsResponse>> getOrderDetails(
        @PathVariable Long orderId
    ) {
        log.info("API: Getting comprehensive details for order id: {}", orderId);
        OrderDetailsResponse result = orderWorkflowService.getOrderDetails(orderId);
        return ResponseEntity.ok(ApiResponse.success("Operation completed successfully", result));
    }

    /**
     * Batch operation: Confirm multiple orders at once.
     *
     * @param orderIds list of order IDs to confirm
     * @return list of updated order responses
     */
    @PostMapping("/batch-confirm")
    public ResponseEntity<ApiResponse<List<OrderResponse>>> batchConfirmOrders(
        @RequestBody List<Long> orderIds
    ) {
        log.info("API: Batch confirming {} orders", orderIds.size());
        List<OrderResponse> results = orderIds.stream()
            .map(orderWorkflowService::confirmOrder)
            .toList();
        return ResponseEntity.ok(ApiResponse.success("Batch confirmation completed", results));
    }

    /**
     * Batch operation: Cancel multiple orders at once.
     *
     * @param request batch cancellation request with order IDs and reason
     * @return list of updated order responses
     */
    @PostMapping("/batch-cancel")
    public ResponseEntity<ApiResponse<List<OrderResponse>>> batchCancelOrders(
        @RequestBody BatchCancellationRequest request
    ) {
        log.info("API: Batch cancelling {} orders", request.orderIds().size());
        CancellationRequest cancellationRequest = new CancellationRequest(
            request.reason(),
            request.reasonCode(),
            request.initiatedBy(),
            null
        );
        List<OrderResponse> results = request.orderIds().stream()
            .map(orderId -> orderWorkflowService.cancelOrder(orderId, cancellationRequest))
            .toList();
        return ResponseEntity.ok(ApiResponse.success("Batch cancellation completed", results));
    }

    /**
     * Request DTO for batch cancellation operation.
     */
    public record BatchCancellationRequest(
        List<Long> orderIds,
        String reason,
        String reasonCode,
        String initiatedBy
    ) {}
}
