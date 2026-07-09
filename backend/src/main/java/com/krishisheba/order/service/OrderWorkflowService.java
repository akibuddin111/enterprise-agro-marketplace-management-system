package com.krishisheba.order.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.krishisheba.cart.dao.CartDao;
import com.krishisheba.cart.dto.CartItemValidationResponse;
import com.krishisheba.cart.dto.CartTotals;
import com.krishisheba.cart.dto.CartValidationResult;
import com.krishisheba.cart.entity.Cart;
import com.krishisheba.cart.entity.CartItem;
import com.krishisheba.common.enums.OrderStatus;
import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.inventory.dao.InventoryDao;
import com.krishisheba.inventory.entity.Warehouse;
import com.krishisheba.inventory.service.InventoryService;
import com.krishisheba.invoice.dao.InvoiceDao;
import com.krishisheba.invoice.entity.Invoice;
import com.krishisheba.order.dao.OrderDao;
import com.krishisheba.order.dto.CancellationRequest;
import com.krishisheba.order.dto.CheckoutRequest;
import com.krishisheba.order.dto.CheckoutResponse;
import com.krishisheba.order.dto.OrderDetailsResponse;
import com.krishisheba.order.dto.OrderItemResponse;
import com.krishisheba.order.dto.OrderRequest;
import com.krishisheba.order.dto.OrderResponse;
import com.krishisheba.order.dto.OrderStatusHistoryResponse;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;
import com.krishisheba.order.entity.OrderStatusHistory;
import com.krishisheba.order.mapper.OrderMapper;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.shipment.dao.ShipmentDao;
import com.krishisheba.shipment.entity.Shipment;
import com.krishisheba.vendor.dao.VendorDao;
import com.krishisheba.vendor.entity.Vendor;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Order Workflow Service - Orchestrates business workflows across modules.
 *
 * <p>This service coordinates the following workflows:
 * <ul>
 *   <li>Cart → Order conversion (Checkout)</li>
 *   <li>Order → Inventory integration (Reservation/Deduction)</li>
 *   <li>Order → Invoice generation</li>
 *   <li>Order → Shipment creation</li>
 *   <li>Order status transitions and lifecycle management</li>
 *   <li>Order cancellation with inventory rollback</li>
 * </ul>
 *
 * <p>All operations are transactional to ensure data consistency across modules.
 */
@Service
public class OrderWorkflowService {

    private static final Logger log = LoggerFactory.getLogger(OrderWorkflowService.class);

    private final OrderDao orderDao;
    private final CartDao cartDao;
    private final InventoryDao inventoryDao;
    private final InventoryService inventoryService;
    private final InvoiceDao invoiceDao;
    private final ShipmentDao shipmentDao;
    private final CompanyDao companyDao;
    private final ProductDao productDao;
    private final VendorDao vendorDao;
    private final OrderMapper mapper;

    /**
     * Constructor for dependency injection.
     */
    public OrderWorkflowService(
        OrderDao orderDao,
        CartDao cartDao,
        InventoryDao inventoryDao,
        InventoryService inventoryService,
        InvoiceDao invoiceDao,
        ShipmentDao shipmentDao,
        CompanyDao companyDao,
        ProductDao productDao,
        VendorDao vendorDao,
        OrderMapper mapper
    ) {
        this.orderDao = orderDao;
        this.cartDao = cartDao;
        this.inventoryDao = inventoryDao;
        this.inventoryService = inventoryService;
        this.invoiceDao = invoiceDao;
        this.shipmentDao = shipmentDao;
        this.companyDao = companyDao;
        this.productDao = productDao;
        this.vendorDao = vendorDao;
        this.mapper = mapper;
    }

    // ========================================
    // PHASE 2: Cart to Order Conversion
    // ========================================

    /**
     * Validates a cart before checkout.
     * Checks inventory availability, product status, and pricing.
     *
     * @param cartId the cart ID to validate
     * @return validation result with errors, warnings, and item details
     */
    @Transactional(readOnly = true)
    public CartValidationResult validateCart(Long cartId) {
        log.info("Validating cart with id: {}", cartId);

        // Check if cart exists
        Cart cart = cartDao.findCart(cartId);
        if (cart == null) {
            return CartValidationResult.invalid(List.of("Cart not found"), List.of());
        }

        // Get cart items
        List<CartItem> cartItems = cartDao.findCartItems(cartId);
        if (cartItems.isEmpty()) {
            return CartValidationResult.invalid(List.of("Cart is empty"), List.of());
        }

        // For now, use the first warehouse (in production, this should come from request)
        Long warehouseId = getDefaultWarehouseId();

        // Validate each item
        var resultBuilder = new CartValidationResult.Builder();
        var items = new java.util.ArrayList<CartItemValidationResponse>();
        var warnings = new java.util.ArrayList<String>();

        for (CartItem item : cartItems) {
            var itemValidation = validateCartItem(item, warehouseId);
            items.add(itemValidation);

            if (!itemValidation.valid()) {
                resultBuilder.addError(itemValidation.message());
            } else if (itemValidation.priceChanged()) {
                warnings.add(String.format(
                    "Price changed for %s: was %s, now %s",
                    itemValidation.getDisplayName(),
                    itemValidation.cartPrice(),
                    itemValidation.currentPrice()
                ));
            }
        }

        // Calculate totals
        CartTotals totals = calculateCartTotals(cartItems);

        // Build result
        if (warnings.isEmpty()) {
            resultBuilder.items(items).totals(totals);
        } else {
            resultBuilder.addWarnings(warnings).items(items).totals(totals);
        }

        CartValidationResult result = resultBuilder.build();
        log.info("Cart validation result: valid={}, errors={}, warnings={}",
            result.valid(), result.errors().size(), result.warnings().size());

        return result;
    }

    /**
     * Converts a cart into an order (Checkout).
     * Validates cart, creates order, reserves inventory, and clears cart.
     *
     * @param cartId the cart ID to checkout
     * @param request checkout request with shipping details
     * @return checkout response with created order and any warnings
     * @throws com.krishisheba.common.exception.BusinessException if validation fails
     */
    @Transactional
    public CheckoutResponse checkoutCart(Long cartId, CheckoutRequest request) {
        log.info("Starting checkout for cart id: {}", cartId);

        // 1. Validate cart
        CartValidationResult validation = validateCart(cartId);
        if (!validation.valid()) {
            log.warn("Cart validation failed: {}", validation.getErrorMessage());
            throw new com.krishisheba.common.exception.BadRequestException(
                "Cart validation failed: " + validation.getErrorMessage()
            );
        }

        // 2. Get cart and items
        Cart cart = cartDao.findCart(cartId);
        List<CartItem> cartItems = cartDao.findCartItems(cartId);

        // 3. Determine vendor (all items must be from same vendor for now)
        Long vendorId = determineVendor(cartItems);
        if (vendorId == null) {
            throw new com.krishisheba.common.exception.BadRequestException(
                "Cannot determine vendor from cart items"
            );
        }

        // 4. Create order
        Order order = new Order();
        order.setOrderCode(generateOrderCode());
        order.setCompany(cart.getCompany());
        order.setOrderDate(LocalDate.now());
        order.setApprovalStatus("PENDING");
        order.setLifecycleStatus(OrderStatus.PENDING.name());
        order.setFinancialStatus("UNPAID");
        order.setShipmentStatus("PENDING");
        if (request.notes() != null && !request.notes().isBlank()) {
            order.setNotes(request.notes());
        }

        order = orderDao.save(order);
        log.info("Created order with id: {} and code: {}", order.getId(), order.getOrderCode());

        // 5. Create order items from cart items
        for (CartItem cartItem : cartItems) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(cartItem.getProduct());
            orderItem.setVariant(cartItem.getVariant());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setUnitPrice(cartItem.getUnitPrice());
            orderItem.setTaxAmount(cartItem.getTaxAmount());
            orderItem.setDiscountAmount(cartItem.getDiscountAmount());
            orderItem.setLineTotal(cartItem.getLineTotal());
            orderDao.save(orderItem);
        }

        // 6. Reserve inventory
        for (CartItem cartItem : cartItems) {
            if (cartItem.getVariant() != null) {
                inventoryService.reserveStock(
                    cartItem.getVariant().getId(),
                    request.warehouseId(),
                    cartItem.getQuantity(),
                    "ORDER",
                    order.getId()
                );
                log.info("Reserved inventory for variant: {}, quantity: {}",
                    cartItem.getVariant().getId(), cartItem.getQuantity());
            }
        }

        // 7. Calculate and save order totals
        updateOrderTotals(order);

        // 8. Update cart status
        cart.setStatus("CONVERTED");
        cartDao.update(cart);

        // 9. Clear cart items
        List<CartItem> itemsToClear = cartDao.findCartItems(cartId);
        for (CartItem item : itemsToClear) {
            cartDao.delete(item);
        }
        log.info("Cleared {} cart items for cart id: {}", itemsToClear.size(), cartId);

        // 10. Return response
        OrderResponse orderResponse = mapper.toResponse(order);
        return CheckoutResponse.success(orderResponse, validation.warnings());
    }

    // ========================================
    // PHASE 3: Order Processing
    // ========================================

    /**
     * Creates an invoice from an order.
     * Copies all order items to invoice items and calculates totals.
     *
     * @param order the order to create invoice from
     * @return the created invoice
     */
    @Transactional
    public com.krishisheba.invoice.entity.Invoice createInvoiceFromOrder(Order order) {
        log.info("Creating invoice for order: {}", order.getId());

        // 1. Create invoice
        com.krishisheba.invoice.entity.Invoice invoice = new com.krishisheba.invoice.entity.Invoice();
        invoice.setInvoiceCode(generateInvoiceCode());
        invoice.setOrder(order);
        invoice.setCompany(order.getCompany());
        invoice.setLifecycleStatus(com.krishisheba.common.enums.InvoiceStatus.DRAFT.name());
        invoice.setFinancialStatus("UNPAID");
        invoice.setInvoiceDate(java.time.LocalDate.now());
        invoice.setDueDate(java.time.LocalDate.now().plusDays(30)); // Default 30-day payment terms

        invoice = invoiceDao.save(invoice);
        log.info("Created invoice with id: {} and code: {}", invoice.getId(), invoice.getInvoiceCode());

        // 2. Get order items
        List<OrderItem> orderItems = orderDao.findOrderItems(order.getId());

        // 3. Create invoice items from order items
        for (OrderItem orderItem : orderItems) {
            com.krishisheba.invoice.entity.InvoiceItem invoiceItem = new com.krishisheba.invoice.entity.InvoiceItem();
            invoiceItem.setInvoice(invoice);
            invoiceItem.setProduct(orderItem.getProduct());
            invoiceItem.setVariant(orderItem.getVariant());
            invoiceItem.setQuantity(orderItem.getQuantity());
            invoiceItem.setUnitPrice(orderItem.getUnitPrice());
            invoiceItem.setTaxAmount(orderItem.getTaxAmount());
            invoiceItem.setDiscountAmount(orderItem.getDiscountAmount());
            invoiceItem.setLineTotal(orderItem.getLineTotal());

            invoiceDao.save(invoiceItem);
        }

        // 4. Calculate and save invoice totals
        updateInvoiceTotals(invoice);

        log.info("Invoice created successfully for order: {}, invoice id: {}", order.getId(), invoice.getId());
        return invoice;
    }

    /**
     * Creates a shipment from an order.
     * Copies all order items to shipment items and uses default warehouse.
     *
     * @param order the order to create shipment from
     * @param warehouseId the warehouse ID to ship from
     * @return the created shipment
     */
    @Transactional
    public com.krishisheba.shipment.entity.Shipment createShipmentFromOrder(Order order, Long warehouseId) {
        log.info("Creating shipment for order: {}", order.getId());

        // 1. Get warehouse
        if (warehouseId == null) {
            warehouseId = getDefaultWarehouseId();
        }
        Warehouse warehouse = inventoryDao.findWarehouse(warehouseId);

        // 2. Get vendor from order items
        List<OrderItem> orderItems = orderDao.findOrderItems(order.getId());
        if (orderItems.isEmpty()) {
            throw new com.krishisheba.common.exception.BadRequestException("Cannot create shipment: order has no items");
        }

        // Get vendor from first item
        com.krishisheba.vendor.entity.Vendor vendor = orderItems.get(0).getProduct().getVendor();

        // 3. Create shipment
        com.krishisheba.shipment.entity.Shipment shipment = new com.krishisheba.shipment.entity.Shipment();
        shipment.setShipmentCode(generateShipmentCode());
        shipment.setOrder(order);
        shipment.setVendor(vendor);
        shipment.setWarehouse(warehouse);
        shipment.setCompany(order.getCompany());
        shipment.setShipmentStatus(com.krishisheba.common.enums.ShipmentStatus.PENDING.name());
        shipment.setShippingAddressLabel("Default Address"); // TODO: Get from order/customer
        shipment.setNotes("Shipment for order " + order.getOrderCode());

        shipment = shipmentDao.save(shipment);
        log.info("Created shipment with id: {} and code: {}", shipment.getId(), shipment.getShipmentCode());

        // 4. Create shipment items from order items
        for (OrderItem orderItem : orderItems) {
            com.krishisheba.shipment.entity.ShipmentItem shipmentItem = new com.krishisheba.shipment.entity.ShipmentItem();
            shipmentItem.setShipment(shipment);
            shipmentItem.setOrderItem(orderItem);
            shipmentItem.setProductVariant(orderItem.getVariant());
            shipmentItem.setProductVariantName(orderItem.getVariant() != null ? orderItem.getVariant().getVariantName() : "");
            shipmentItem.setQuantity(orderItem.getQuantity());

            shipmentDao.save(shipmentItem);
        }

        // 5. Create initial status history
        com.krishisheba.shipment.entity.ShipmentStatusHistory statusHistory = new com.krishisheba.shipment.entity.ShipmentStatusHistory();
        statusHistory.setShipment(shipment);
        statusHistory.setNewStatus(com.krishisheba.common.enums.ShipmentStatus.PENDING.name());
        statusHistory.setChangedAt(java.time.LocalDateTime.now());
        statusHistory.setChangedBy("SYSTEM");
        statusHistory.setRemarks("Shipment created");

        shipmentDao.save(statusHistory);

        log.info("Shipment created successfully for order: {}, shipment id: {}", order.getId(), shipment.getId());
        return shipment;
    }

    /**
     * Confirms an order.
     * Updates order status, commits inventory, generates invoice, and creates shipment.
     *
     * @param orderId the order ID to confirm
     * @return updated order response
     * @throws com.krishisheba.common.exception.BusinessException if order cannot be confirmed
     */
    @Transactional
    public OrderResponse confirmOrder(Long orderId) {
        log.info("Confirming order with id: {}", orderId);

        // 1. Get order
        Order order = orderDao.findOrder(orderId);
        if (order == null) {
            throw new com.krishisheba.common.exception.ResourceNotFoundException("Order not found");
        }

        // 2. Validate order state
        OrderStatus currentStatus = OrderStatus.valueOf(order.getLifecycleStatus());
        if (!currentStatus.canTransitionTo(OrderStatus.CONFIRMED)) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Order cannot be confirmed from status: %s", currentStatus)
            );
        }

        // 3. Update order status
        String oldLifecycleStatus = order.getLifecycleStatus();
        String oldApprovalStatus = order.getApprovalStatus();

        order.setLifecycleStatus(OrderStatus.CONFIRMED.name());
        order.setApprovalStatus("APPROVED");
        orderDao.update(order);

        // Record lifecycle status change
        recordStatusChange(order, oldLifecycleStatus, OrderStatus.CONFIRMED.name(), "LIFECYCLE", "SYSTEM", "Order confirmed");

        // Record approval status change
        recordStatusChange(order, oldApprovalStatus, "APPROVED", "APPROVAL", "SYSTEM", "Order auto-approved on confirmation");

        // 4. Commit inventory reservations
        inventoryService.commitReservedStock("ORDER", orderId);
        log.info("Committed inventory reservations for order: {}", orderId);

        // 5. Generate invoice
        com.krishisheba.invoice.entity.Invoice invoice = createInvoiceFromOrder(order);
        log.info("Generated invoice {} for order: {}", invoice.getId(), orderId);

        // 6. Create shipment
        com.krishisheba.shipment.entity.Shipment shipment = createShipmentFromOrder(order, getDefaultWarehouseId());
        log.info("Created shipment {} for order: {}", shipment.getId(), orderId);

        // 7. Update order with references
        String oldShipmentStatus = order.getShipmentStatus();
        order.setShipmentStatus("PENDING");
        orderDao.update(order);

        // Record shipment status change
        recordStatusChange(order, oldShipmentStatus, "PENDING", "SHIPMENT", "SYSTEM", "Shipment created for order");

        log.info("Order {} confirmed successfully with invoice {} and shipment {}", orderId, invoice.getId(), shipment.getId());
        return mapper.toResponse(order);
    }

    // ========================================
    // PHASE 4: Status Management
    // ========================================

    /**
     * Cancels an order.
     * Updates order status and releases inventory reservations.
     *
     * @param orderId the order ID to cancel
     * @param request cancellation request with reason
     * @return updated order response
     * @throws com.krishisheba.common.exception.BusinessException if order cannot be cancelled
     */
    @Transactional
    public OrderResponse cancelOrder(Long orderId, CancellationRequest request) {
        log.info("Cancelling order with id: {}, reason: {}", orderId, request.reason());

        // 1. Get order
        Order order = orderDao.findOrder(orderId);
        if (order == null) {
            throw new com.krishisheba.common.exception.ResourceNotFoundException("Order not found");
        }

        // 2. Validate cancellable state
        OrderStatus currentStatus = OrderStatus.valueOf(order.getLifecycleStatus());
        if (!currentStatus.canCancel()) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Order cannot be cancelled from status: %s", currentStatus)
            );
        }

        // 3. Release inventory reservations
        inventoryService.releaseReservedStock("ORDER", orderId);
        log.info("Released inventory reservations for order: {}", orderId);

        // 4. Update invoice status if exists
        // TODO: Phase 3 - Find and update invoice

        // 5. Update shipment status if exists
        // TODO: Phase 3 - Find and update shipment

        // 6. Update order status
        String oldStatus = order.getLifecycleStatus();
        order.setLifecycleStatus(OrderStatus.CANCELLED.name());
        orderDao.update(order);

        // 7. Record status change
        recordStatusChange(order, oldStatus, OrderStatus.CANCELLED.name(), "LIFECYCLE", "SYSTEM", request.reason());

        log.info("Order {} cancelled successfully", orderId);
        return mapper.toResponse(order);
    }

    /**
     * Gets order status information.
     *
     * @param orderId the order ID
     * @return order response with current status
     */
    @Transactional(readOnly = true)
    public OrderResponse getOrderStatus(Long orderId) {
        Order order = orderDao.findOrder(orderId);
        if (order == null) {
            throw new com.krishisheba.common.exception.ResourceNotFoundException("Order not found");
        }
        return mapper.toResponse(order);
    }

    // ========================================
    // Private Helper Methods
    // ========================================

    /**
     * Validates a single cart item.
     */
    private CartItemValidationResponse validateCartItem(CartItem item, Long warehouseId) {
        // Check if product exists and is active
        Product product = item.getProduct();
        if (product == null) {
            return CartItemValidationResponse.notAvailable(
                item.getId(),
                "Unknown Product",
                "",
                "",
                item.getQuantity(),
                "Product not found"
            );
        }

        // Check if variant exists and is active
        ProductVariant variant = item.getVariant();
        if (variant == null) {
            return CartItemValidationResponse.notAvailable(
                item.getId(),
                product.getName(),
                product.getProductCode(),
                "",
                item.getQuantity(),
                "Product variant not found"
            );
        }

        // Check inventory availability
        boolean available = inventoryService.checkAvailability(variant.getId(), warehouseId, item.getQuantity());
        int availableQty = inventoryService.getAvailableQuantity(variant.getId(), warehouseId);

        if (!available) {
            return CartItemValidationResponse.outOfStock(
                item.getId(),
                product.getName(),
                product.getProductCode(),
                variant.getVariantName(),
                item.getQuantity(),
                availableQty
            );
        }

        // Check pricing
        java.math.BigDecimal currentPrice = variant.getUnitPrice();
        java.math.BigDecimal cartPrice = item.getUnitPrice();

        if (currentPrice.compareTo(cartPrice) != 0) {
            return CartItemValidationResponse.validWithPriceChange(
                item.getId(),
                product.getName(),
                product.getProductCode(),
                variant.getVariantName(),
                item.getQuantity(),
                availableQty,
                currentPrice,
                cartPrice
            );
        }

        return CartItemValidationResponse.valid(
            item.getId(),
            product.getName(),
            product.getProductCode(),
            variant.getVariantName(),
            item.getQuantity(),
            availableQty,
            currentPrice
        );
    }

    /**
     * Determines the vendor from cart items.
     * For now, all items must be from the same vendor.
     */
    private Long determineVendor(List<CartItem> items) {
        if (items.isEmpty()) {
            return null;
        }

        // Get vendor from first product
        Product firstProduct = items.get(0).getProduct();
        if (firstProduct == null || firstProduct.getVendor() == null) {
            return null;
        }

        Long vendorId = firstProduct.getVendor().getId();

        // Verify all items are from the same vendor
        for (CartItem item : items) {
            Product product = item.getProduct();
            if (product == null || product.getVendor() == null) {
                return null;
            }
            if (!product.getVendor().getId().equals(vendorId)) {
                throw new com.krishisheba.common.exception.BadRequestException(
                    "All items must be from the same vendor"
                );
            }
        }

        return vendorId;
    }

    /**
     * Calculates cart totals from cart items.
     */
    private CartTotals calculateCartTotals(List<CartItem> items) {
        java.math.BigDecimal subtotal = java.math.BigDecimal.ZERO;
        java.math.BigDecimal taxTotal = java.math.BigDecimal.ZERO;
        java.math.BigDecimal discountTotal = java.math.BigDecimal.ZERO;
        int totalItems = items.size();
        int totalQuantity = 0;

        for (CartItem item : items) {
            subtotal = subtotal.add(item.getLineTotal() != null ? item.getLineTotal() : java.math.BigDecimal.ZERO);
            taxTotal = taxTotal.add(item.getTaxAmount() != null ? item.getTaxAmount() : java.math.BigDecimal.ZERO);
            discountTotal = discountTotal.add(item.getDiscountAmount() != null ? item.getDiscountAmount() : java.math.BigDecimal.ZERO);
            totalQuantity += item.getQuantity() != null ? item.getQuantity() : 0;
        }

        java.math.BigDecimal grandTotal = subtotal
            .add(taxTotal)
            .subtract(discountTotal);

        return CartTotals.of(subtotal, taxTotal, discountTotal, grandTotal, totalItems, totalQuantity);
    }

    /**
     * Updates order totals based on order items.
     */
    private void updateOrderTotals(Order order) {
        List<OrderItem> items = orderDao.findOrderItems(order.getId());

        java.math.BigDecimal subtotal = java.math.BigDecimal.ZERO;
        java.math.BigDecimal taxTotal = java.math.BigDecimal.ZERO;
        java.math.BigDecimal discountTotal = java.math.BigDecimal.ZERO;

        for (OrderItem item : items) {
            subtotal = subtotal.add(item.getLineTotal() != null ? item.getLineTotal() : java.math.BigDecimal.ZERO);
            taxTotal = taxTotal.add(item.getTaxAmount() != null ? item.getTaxAmount() : java.math.BigDecimal.ZERO);
            discountTotal = discountTotal.add(item.getDiscountAmount() != null ? item.getDiscountAmount() : java.math.BigDecimal.ZERO);
        }

        java.math.BigDecimal grandTotal = subtotal.add(taxTotal).subtract(discountTotal);

        order.setSubtotal(subtotal);
        order.setTaxTotal(taxTotal);
        order.setDiscountTotal(discountTotal);
        order.setGrandTotal(grandTotal);

        orderDao.update(order);
    }

    /**
     * Generates a unique order code.
     */
    private String generateOrderCode() {
        // TODO: Implement proper order code generation
        // For now, use timestamp-based code
        return "ORD-" + System.currentTimeMillis();
    }

    /**
     * Generates a unique invoice code.
     */
    private String generateInvoiceCode() {
        // TODO: Implement proper invoice code generation
        // For now, use timestamp-based code
        return "INV-" + System.currentTimeMillis();
    }

    /**
     * Generates a unique shipment code.
     */
    private String generateShipmentCode() {
        // TODO: Implement proper shipment code generation
        // For now, use timestamp-based code
        return "SHP-" + System.currentTimeMillis();
    }

    /**
     * Updates invoice totals based on invoice items.
     */
    private void updateInvoiceTotals(com.krishisheba.invoice.entity.Invoice invoice) {
        List<com.krishisheba.invoice.entity.InvoiceItem> items = invoiceDao.findInvoiceItems(invoice.getId());

        java.math.BigDecimal subtotal = java.math.BigDecimal.ZERO;
        java.math.BigDecimal taxTotal = java.math.BigDecimal.ZERO;
        java.math.BigDecimal discountTotal = java.math.BigDecimal.ZERO;

        for (com.krishisheba.invoice.entity.InvoiceItem item : items) {
            subtotal = subtotal.add(item.getLineTotal() != null ? item.getLineTotal() : java.math.BigDecimal.ZERO);
            taxTotal = taxTotal.add(item.getTaxAmount() != null ? item.getTaxAmount() : java.math.BigDecimal.ZERO);
            discountTotal = discountTotal.add(item.getDiscountAmount() != null ? item.getDiscountAmount() : java.math.BigDecimal.ZERO);
        }

        java.math.BigDecimal grandTotal = subtotal.add(taxTotal).subtract(discountTotal);
        java.math.BigDecimal dueTotal = grandTotal.subtract(invoice.getPaidTotal() != null ? invoice.getPaidTotal() : java.math.BigDecimal.ZERO);

        invoice.setSubtotal(subtotal);
        invoice.setTaxTotal(taxTotal);
        invoice.setDiscountTotal(discountTotal);
        invoice.setGrandTotal(grandTotal);
        invoice.setDueTotal(dueTotal);

        invoiceDao.update(invoice);
    }

    /**
     * Gets the default warehouse ID.
     * In production, this should come from company configuration or user selection.
     */
    private Long getDefaultWarehouseId() {
        // TODO: Implement proper warehouse selection logic
        // For now, return the first warehouse found
        List<Warehouse> warehouses = inventoryDao.findWarehouses();
        if (warehouses.isEmpty()) {
            throw new com.krishisheba.common.exception.BadRequestException("No warehouses configured");
        }
        return warehouses.get(0).getId();
    }

    /**
     * Records a status change for an order.
     * Creates an order status history entry.
     *
     * @param order the order whose status changed
     * @param oldStatus the old status value
     * @param newStatus the new status value
     * @param statusType the type of status (LIFECYCLE, APPROVAL, FINANCIAL, SHIPMENT)
     * @param changedBy who made the change (user ID or SYSTEM)
     * @param remarks any notes about the change
     */
    private void recordStatusChange(Order order, String oldStatus, String newStatus, String statusType, String changedBy, String remarks) {
        OrderStatusHistory history = new OrderStatusHistory();
        history.setOrder(order);
        history.setStatusType(statusType);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setChangedBy(changedBy != null ? changedBy : "SYSTEM");
        history.setChangedAt(java.time.LocalDateTime.now());
        history.setRemarks(remarks);

        // Optional: Add IP address and user agent if available
        // history.setIpAddress(getClientIpAddress());
        // history.setUserAgent(getUserAgent());

        orderDao.save(history);

        log.info("Status change recorded for order {}: {} {} -> {}, type: {}, by: {}",
            order.getId(), statusType, oldStatus, newStatus, changedBy);
    }

    /**
     * Gets status history for an order.
     *
     * @param orderId the order ID
     * @return list of status history entries
     */
    @Transactional(readOnly = true)
    public List<OrderStatusHistoryResponse> getOrderStatusHistory(Long orderId) {
        log.info("Fetching status history for order: {}", orderId);

        Order order = orderDao.findOrder(orderId);
        if (order == null) {
            throw new com.krishisheba.common.exception.ResourceNotFoundException("Order not found");
        }

        List<OrderStatusHistory> historyList = orderDao.findOrderStatusHistory(orderId);
        return historyList.stream()
            .map(history -> OrderStatusHistoryResponse.of(history, order.getOrderCode()))
            .toList();
    }

    /**
     * Gets comprehensive order details for the Order Details page.
     * Aggregates data from orders, invoices, shipments, and inventory transactions.
     *
     * @param orderId the order ID
     * @return comprehensive order details response
     */
    @Transactional(readOnly = true)
    public OrderDetailsResponse getOrderDetails(Long orderId) {
        log.info("Fetching comprehensive details for order: {}", orderId);

        // Get order
        Order order = orderDao.findOrder(orderId);
        if (order == null) {
            throw new com.krishisheba.common.exception.ResourceNotFoundException("Order not found");
        }

        // Build order info
        OrderDetailsResponse.OrderInfo orderInfo = new OrderDetailsResponse.OrderInfo(
            order.getId(),
            order.getOrderCode(),
            order.getLifecycleStatus(),
            order.getApprovalStatus(),
            order.getFinancialStatus(),
            order.getShipmentStatus(),
            order.getOrderDate(),
            order.getSubtotal(),
            order.getTaxTotal(),
            order.getDiscountTotal(),
            order.getGrandTotal(),
            order.getNotes(),
            order.getCreatedAt(),
            order.getUpdatedAt(),
            new OrderDetailsResponse.CompanyInfo(
                order.getCompany().getId(),
                order.getCompany().getCompanyName(),
                order.getCompany().getCompanyCode()
            )
        );

        // Get invoice details
        OrderDetailsResponse.InvoiceDetails invoiceDetails = null;
        try {
            java.util.List<com.krishisheba.invoice.entity.Invoice> invoices = invoiceDao.findInvoices().stream()
                .filter(inv -> order.getId().equals(inv.getOrder().getId()))
                .toList();

            if (!invoices.isEmpty()) {
                com.krishisheba.invoice.entity.Invoice invoice = invoices.get(0);
                java.util.List<com.krishisheba.invoice.entity.InvoiceItem> invoiceItems =
                    invoiceDao.findInvoiceItems(invoice.getId());

                java.util.List<OrderDetailsResponse.InvoiceItemSummary> invoiceItemSummaries =
                    invoiceItems.stream()
                        .map(item -> new OrderDetailsResponse.InvoiceItemSummary(
                            item.getId(),
                            item.getProduct() != null ? item.getProduct().getName() : "",
                            item.getVariant() != null ? item.getVariant().getVariantCode() : "",
                            item.getQuantity(),
                            item.getUnitPrice(),
                            item.getLineTotal()
                        ))
                        .toList();

                invoiceDetails = new OrderDetailsResponse.InvoiceDetails(
                    invoice.getId(),
                    invoice.getInvoiceCode(),
                    invoice.getLifecycleStatus(),
                    invoice.getFinancialStatus(),
                    invoice.getInvoiceDate(),
                    invoice.getDueDate(),
                    invoice.getSubtotal(),
                    invoice.getTaxTotal(),
                    invoice.getDiscountTotal(),
                    invoice.getGrandTotal(),
                    invoice.getPaidTotal(),
                    invoice.getDueTotal(),
                    invoice.getCreatedAt(),
                    invoiceItemSummaries
                );
            }
        } catch (Exception e) {
            log.warn("Could not fetch invoice details for order {}: {}", orderId, e.getMessage());
        }

        // Get shipment details
        OrderDetailsResponse.ShipmentDetails shipmentDetails = null;
        try {
            java.util.List<com.krishisheba.shipment.entity.Shipment> shipments = shipmentDao.findShipments().stream()
                .filter(shp -> order.getId().equals(shp.getOrder().getId()))
                .toList();

            if (!shipments.isEmpty()) {
                com.krishisheba.shipment.entity.Shipment shipment = shipments.get(0);
                java.util.List<com.krishisheba.shipment.entity.ShipmentItem> shipmentItems =
                    shipmentDao.findShipmentItems(shipment.getId());

                java.util.List<OrderDetailsResponse.ShipmentItemSummary> shipmentItemSummaries =
                    shipmentItems.stream()
                        .map(item -> new OrderDetailsResponse.ShipmentItemSummary(
                            item.getId(),
                            item.getProductVariantName(),
                            item.getProductVariant() != null ? item.getProductVariant().getVariantCode() : "",
                            item.getQuantity()
                        ))
                        .toList();

                java.util.List<com.krishisheba.shipment.entity.ShipmentStatusHistory> trackingHistory =
                    shipmentDao.findShipmentTrackingHistory(shipment.getId());

                java.util.List<OrderDetailsResponse.ShipmentStatusHistoryItem> trackingHistoryItems =
                    trackingHistory.stream()
                        .map(history -> new OrderDetailsResponse.ShipmentStatusHistoryItem(
                            history.getId(),
                            history.getOldStatus(),
                            history.getNewStatus(),
                            history.getRemarks(),
                            history.getChangedBy(),
                            history.getChangedAt()
                        ))
                        .toList();

                shipmentDetails = new OrderDetailsResponse.ShipmentDetails(
                    shipment.getId(),
                    shipment.getShipmentCode(),
                    shipment.getShipmentStatus(),
                    shipment.getCourierName(),
                    shipment.getTrackingNumber(),
                    shipment.getDispatchDate(),
                    shipment.getEstimatedDeliveryDate(),
                    shipment.getDeliveredDate(),
                    shipment.getNotes(),
                    shipment.getCreatedAt(),
                    shipmentItemSummaries,
                    trackingHistoryItems
                );
            }
        } catch (Exception e) {
            log.warn("Could not fetch shipment details for order {}: {}", orderId, e.getMessage());
        }

        // Get inventory transactions
        java.util.List<OrderDetailsResponse.InventoryTransactionSummary> inventoryTransactions =
            inventoryDao.findInventoryTransactions().stream()
                .filter(tx -> "ORDER".equals(tx.getReferenceType()) &&
                              orderId.toString().equals(tx.getReferenceId()))
                .map(tx -> new OrderDetailsResponse.InventoryTransactionSummary(
                    tx.getId(),
                    tx.getTransactionCode(),
                    tx.getTransactionType(),
                    tx.getProductVariant() != null ? tx.getProductVariant().getVariantCode() : "",
                    tx.getQuantityChange(),
                    tx.getWarehouse() != null ? tx.getWarehouse().getWarehouseName() : "",
                    tx.getReferenceType(),
                    tx.getReferenceId(),
                    tx.getCreatedAt()
                ))
                .toList();

        // Get order status history
        java.util.List<OrderDetailsResponse.OrderStatusHistoryItem> statusHistoryItems =
            orderDao.findOrderStatusHistory(orderId).stream()
                .map(history -> new OrderDetailsResponse.OrderStatusHistoryItem(
                    history.getId(),
                    history.getStatusType(),
                    history.getOldStatus(),
                    history.getNewStatus(),
                    history.getChangedBy(),
                    history.getChangedAt(),
                    history.getRemarks()
                ))
                .toList();

        return new OrderDetailsResponse(
            orderInfo,
            invoiceDetails,
            shipmentDetails,
            inventoryTransactions,
            statusHistoryItems
        );
    }
}
