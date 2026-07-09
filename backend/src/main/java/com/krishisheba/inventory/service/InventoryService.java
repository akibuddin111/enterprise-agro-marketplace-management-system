package com.krishisheba.inventory.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.krishisheba.catalog.dao.CatalogDao;
import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.inventory.dao.InventoryDao;
import com.krishisheba.inventory.dto.InventoryLevelRequest;
import com.krishisheba.inventory.dto.InventoryLevelResponse;
import com.krishisheba.inventory.dto.InventoryTransactionRequest;
import com.krishisheba.inventory.dto.InventoryTransactionResponse;
import com.krishisheba.inventory.dto.WarehouseRequest;
import com.krishisheba.inventory.dto.WarehouseResponse;
import com.krishisheba.inventory.entity.InventoryLevel;
import com.krishisheba.inventory.entity.InventoryTransaction;
import com.krishisheba.inventory.entity.Warehouse;
import com.krishisheba.inventory.mapper.InventoryMapper;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;

import org.springframework.transaction.annotation.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class InventoryService {

    private static final Logger log = LoggerFactory.getLogger(InventoryService.class);

    private final InventoryDao inventoryDao;
    private final CompanyDao companyDao;
    private final ProductDao productDao;
    private final CatalogDao catalogDao;
    private final InventoryMapper mapper;

    public InventoryService(InventoryDao inventoryDao, CompanyDao companyDao, ProductDao productDao, CatalogDao catalogDao, InventoryMapper mapper) {
        this.inventoryDao = inventoryDao;
        this.companyDao = companyDao;
        this.productDao = productDao;
        this.catalogDao = catalogDao;
        this.mapper = mapper;
    }

    public List<WarehouseResponse> getWarehouses() {
        return inventoryDao.findWarehouses().stream().map(mapper::toResponse).toList();
    }

    public WarehouseResponse getWarehouse(Long id) {
        return mapper.toResponse(inventoryDao.findWarehouse(id));
    }

    public WarehouseResponse createWarehouse(WarehouseRequest request) {
        return mapper.toResponse(inventoryDao.save(mapper.toWarehouse(request, company(request.companyId()))));
    }

    public WarehouseResponse updateWarehouse(Long id, WarehouseRequest request) {
        Warehouse warehouse = inventoryDao.findWarehouse(id);
        mapper.updateWarehouse(warehouse, request, request.companyId() == null ? warehouse.getCompany() : company(request.companyId()));
        inventoryDao.update(warehouse);
        return mapper.toResponse(warehouse);
    }

    public void deleteWarehouse(Long id) {
        inventoryDao.delete(inventoryDao.findWarehouse(id));
    }

    public List<InventoryLevelResponse> getInventoryLevels(Map<String, String> filters) {
        return inventoryDao.findInventoryLevels().stream().filter(level -> matchesLevel(level, filters)).map(mapper::toResponse).toList();
    }

    public InventoryLevelResponse getInventoryLevel(Long id) {
        return mapper.toResponse(inventoryDao.findInventoryLevel(id));
    }

    public InventoryLevelResponse createInventoryLevel(InventoryLevelRequest request) {
        InventoryLevel level = mapper.toInventoryLevel(request, product(request.productId()), productVariant(request.productVariantId()), warehouse(request.warehouseId()));
        return mapper.toResponse(inventoryDao.save(level));
    }

    public InventoryLevelResponse updateInventoryLevel(Long id, InventoryLevelRequest request) {
        InventoryLevel level = inventoryDao.findInventoryLevel(id);
        Product product = request.productId() == null ? level.getProduct() : product(request.productId());
        ProductVariant productVariant = request.productVariantId() == null ? level.getProductVariant() : productVariant(request.productVariantId());
        Warehouse warehouse = request.warehouseId() == null ? level.getWarehouse() : warehouse(request.warehouseId());
        mapper.updateInventoryLevel(level, request, product, productVariant, warehouse);
        inventoryDao.update(level);
        return mapper.toResponse(level);
    }

    public void deleteInventoryLevel(Long id) {
        inventoryDao.delete(inventoryDao.findInventoryLevel(id));
    }

    public List<InventoryTransactionResponse> getInventoryTransactions(Map<String, String> filters) {
        return inventoryDao.findInventoryTransactions().stream().filter(transaction -> matchesTransaction(transaction, filters)).map(mapper::toResponse).toList();
    }

    public InventoryTransactionResponse getInventoryTransaction(Long id) {
        return mapper.toResponse(inventoryDao.findInventoryTransaction(id));
    }

    public InventoryTransactionResponse createInventoryTransaction(InventoryTransactionRequest request) {
        InventoryTransaction transaction = mapper.toInventoryTransaction(request, product(request.productId()), productVariant(request.variantId()), warehouse(request.warehouseId()));
        return mapper.toResponse(inventoryDao.save(transaction));
    }

    public InventoryTransactionResponse updateInventoryTransaction(Long id, InventoryTransactionRequest request) {
        InventoryTransaction transaction = inventoryDao.findInventoryTransaction(id);
        Product product = request.productId() == null ? transaction.getProduct() : product(request.productId());
        ProductVariant variant = request.variantId() == null ? transaction.getProductVariant() : productVariant(request.variantId());
        Warehouse warehouse = request.warehouseId() == null ? transaction.getWarehouse() : warehouse(request.warehouseId());
        mapper.updateInventoryTransaction(transaction, request, product, variant, warehouse);
        inventoryDao.update(transaction);
        return mapper.toResponse(transaction);
    }

    public void deleteInventoryTransaction(Long id) {
        inventoryDao.delete(inventoryDao.findInventoryTransaction(id));
    }

    // ========================================
    // PHASE 2: Inventory Availability & Reservation
    // ========================================

    /**
     * Checks if inventory is available for the given variant and warehouse.
     *
     * @param variantId the product variant ID
     * @param warehouseId the warehouse ID
     * @param quantity the quantity needed
     * @return true if sufficient stock is available, false otherwise
     */
    @Transactional(readOnly = true)
    public boolean checkAvailability(Long variantId, Long warehouseId, Integer quantity) {
        if (variantId == null || warehouseId == null || quantity == null || quantity <= 0) {
            return false;
        }

        List<InventoryLevel> levels = inventoryDao.findInventoryLevels();
        InventoryLevel level = levels.stream()
            .filter(l -> l.getWarehouse() != null && l.getWarehouse().getId().equals(warehouseId))
            .filter(l -> l.getProductVariant() != null && l.getProductVariant().getId().equals(variantId))
            .findFirst()
            .orElse(null);

        if (level == null) {
            log.warn("No inventory level found for variant {} in warehouse {}", variantId, warehouseId);
            return false;
        }

        // Available = available_qty - reserved_qty
        int available = level.getAvailableQty() - level.getReservedQty();
        boolean result = available >= quantity;

        log.debug("Availability check for variant {} in warehouse {}: needed={}, available={}, result={}",
            variantId, warehouseId, quantity, available, result);

        return result;
    }

    /**
     * Gets the available quantity for a variant in a warehouse.
     * Available = available_qty - reserved_qty
     *
     * @param variantId the product variant ID
     * @param warehouseId the warehouse ID
     * @return available quantity, or 0 if not found
     */
    @Transactional(readOnly = true)
    public int getAvailableQuantity(Long variantId, Long warehouseId) {
        if (variantId == null || warehouseId == null) {
            return 0;
        }

        List<InventoryLevel> levels = inventoryDao.findInventoryLevels();
        InventoryLevel level = levels.stream()
            .filter(l -> l.getWarehouse() != null && l.getWarehouse().getId().equals(warehouseId))
            .filter(l -> l.getProductVariant() != null && l.getProductVariant().getId().equals(variantId))
            .findFirst()
            .orElse(null);

        if (level == null) {
            return 0;
        }

        return level.getAvailableQty() - level.getReservedQty();
    }

    /**
     * Reserves inventory for an order.
     * Creates a RESERVE transaction and increases reserved_qty.
     *
     * @param variantId the product variant ID
     * @param warehouseId the warehouse ID
     * @param quantity the quantity to reserve
     * @param referenceType the reference type (e.g., "ORDER")
     * @param referenceId the reference ID (e.g., order ID)
     * @return the created inventory transaction
     * @throws com.krishisheba.common.exception.BadRequestException if insufficient stock
     */
    @Transactional
    public InventoryTransaction reserveStock(
        Long variantId,
        Long warehouseId,
        Integer quantity,
        String referenceType,
        Long referenceId
    ) {
        log.info("Reserving stock: variant={}, warehouse={}, quantity={}, referenceType={}, referenceId={}",
            variantId, warehouseId, quantity, referenceType, referenceId);

        // Validate inputs
        if (variantId == null || warehouseId == null || quantity == null || quantity <= 0) {
            throw new com.krishisheba.common.exception.BadRequestException("Invalid reservation parameters");
        }

        // Find inventory level
        List<InventoryLevel> levels = inventoryDao.findInventoryLevels();
        InventoryLevel level = levels.stream()
            .filter(l -> l.getWarehouse() != null && l.getWarehouse().getId().equals(warehouseId))
            .filter(l -> l.getProductVariant() != null && l.getProductVariant().getId().equals(variantId))
            .findFirst()
            .orElseThrow(() -> new com.krishisheba.common.exception.BadRequestException(
                String.format("No inventory level found for variant %s in warehouse %s", variantId, warehouseId)));

        // Check availability
        int available = level.getAvailableQty() - level.getReservedQty();
        if (available < quantity) {
            throw new com.krishisheba.common.exception.BadRequestException(
                String.format("Insufficient stock. Available: %d, Requested: %d", available, quantity));
        }

        // Calculate new quantities
        int beforeReserved = level.getReservedQty();
        int afterReserved = beforeReserved + quantity;

        // Update inventory level
        level.setReservedQty(afterReserved);
        inventoryDao.update(level);

        // Create reservation transaction
        InventoryTransaction transaction = new InventoryTransaction();
        transaction.setTransactionCode(generateTransactionCode("RESERVE"));
        transaction.setProductVariant(level.getProductVariant());
        transaction.setWarehouse(level.getWarehouse());
        transaction.setTransactionType("RESERVE");
        transaction.setReferenceType(referenceType);
        transaction.setReferenceId(referenceId != null ? referenceId.toString() : null);
        transaction.setQuantityChange(quantity); // Positive for reservation
        transaction.setBeforeQuantity(beforeReserved);
        transaction.setAfterQuantity(afterReserved);
        transaction.setNotes(String.format("Reserved %d units for %s:%s", quantity, referenceType, referenceId));

        inventoryDao.save(transaction);

        log.info("Stock reserved successfully: transactionId={}, variant={}, quantity={}",
            transaction.getId(), variantId, quantity);

        return transaction;
    }

    /**
     * Releases reserved inventory (rolls back a reservation).
     * Creates a RELEASE transaction and decreases reserved_qty.
     *
     * @param referenceType the reference type (e.g., "ORDER")
     * @param referenceId the reference ID (e.g., order ID)
     */
    @Transactional
    public void releaseReservedStock(String referenceType, Long referenceId) {
        log.info("Releasing reserved stock: referenceType={}, referenceId={}", referenceType, referenceId);

        // Find all RESERVE transactions for this reference
        List<InventoryTransaction> transactions = inventoryDao.findInventoryTransactions();
        List<InventoryTransaction> reserveTransactions = transactions.stream()
            .filter(t -> "RESERVE".equals(t.getTransactionType()))
            .filter(t -> referenceType.equals(t.getReferenceType()))
            .filter(t -> t.getReferenceId() != null && t.getReferenceId().equals(referenceId.toString()))
            .toList();

        if (reserveTransactions.isEmpty()) {
            log.warn("No reserve transactions found for {}:{}, nothing to release", referenceType, referenceId);
            return;
        }

        // Release each reservation
        for (InventoryTransaction reserveTx : reserveTransactions) {
            releaseReservation(reserveTx);
        }

        log.info("Released {} reserved stock transactions for {}:{}", reserveTransactions.size(), referenceType, referenceId);
    }

    /**
     * Releases a single reservation transaction.
     */
    private void releaseReservation(InventoryTransaction reserveTx) {
        // Find the inventory level
        List<InventoryLevel> levels = inventoryDao.findInventoryLevels();
        InventoryLevel level = levels.stream()
            .filter(l -> l.getWarehouse() != null && l.getWarehouse().getId().equals(reserveTx.getWarehouse().getId()))
            .filter(l -> l.getProductVariant() != null && l.getProductVariant().getId().equals(reserveTx.getProductVariant().getId()))
            .findFirst()
            .orElseThrow(() -> new com.krishisheba.common.exception.BadRequestException(
                "Inventory level not found for reservation"));

        // Calculate new reserved quantity
        int beforeReserved = level.getReservedQty();
        int afterReserved = beforeReserved - reserveTx.getQuantityChange();

        if (afterReserved < 0) {
            log.error("Invalid release: would make reserved_qty negative. Current: {}, Releasing: {}",
                beforeReserved, reserveTx.getQuantityChange());
            throw new com.krishisheba.common.exception.BadRequestException("Cannot release more than reserved");
        }

        // Update inventory level
        level.setReservedQty(afterReserved);
        inventoryDao.update(level);

        // Create RELEASE transaction
        InventoryTransaction releaseTx = new InventoryTransaction();
        releaseTx.setTransactionCode(generateTransactionCode("RELEASE"));
        releaseTx.setProductVariant(reserveTx.getProductVariant());
        releaseTx.setWarehouse(reserveTx.getWarehouse());
        releaseTx.setTransactionType("RELEASE");
        releaseTx.setReferenceType(reserveTx.getReferenceType());
        releaseTx.setReferenceId(reserveTx.getReferenceId());
        releaseTx.setQuantityChange(-reserveTx.getQuantityChange()); // Negative for release
        releaseTx.setBeforeQuantity(beforeReserved);
        releaseTx.setAfterQuantity(afterReserved);
        releaseTx.setNotes(String.format("Released reservation %d", reserveTx.getId()));

        inventoryDao.save(releaseTx);

        log.info("Reservation released: variant={}, warehouse={}, quantity={}",
            reserveTx.getProductVariant().getId(), reserveTx.getWarehouse().getId(), reserveTx.getQuantityChange());
    }

    /**
     * Commits reserved stock (permanently deducts from available_qty).
     * Creates a DEDUCT transaction and decreases both available_qty and reserved_qty.
     *
     * @param referenceType the reference type (e.g., "ORDER")
     * @param referenceId the reference ID (e.g., order ID)
     */
    @Transactional
    public void commitReservedStock(String referenceType, Long referenceId) {
        log.info("Committing reserved stock: referenceType={}, referenceId={}", referenceType, referenceId);

        // Find all RESERVE transactions for this reference
        List<InventoryTransaction> transactions = inventoryDao.findInventoryTransactions();
        List<InventoryTransaction> reserveTransactions = transactions.stream()
            .filter(t -> "RESERVE".equals(t.getTransactionType()))
            .filter(t -> referenceType.equals(t.getReferenceType()))
            .filter(t -> t.getReferenceId() != null && t.getReferenceId().equals(referenceId.toString()))
            .toList();

        if (reserveTransactions.isEmpty()) {
            log.warn("No reserve transactions found for {}:{}, nothing to commit", referenceType, referenceId);
            return;
        }

        // Commit each reservation
        for (InventoryTransaction reserveTx : reserveTransactions) {
            commitReservation(reserveTx);
        }

        log.info("Committed {} reserved stock transactions for {}:{}", reserveTransactions.size(), referenceType, referenceId);
    }

    /**
     * Commits a single reservation transaction.
     * Decreases both available_qty and reserved_qty, creating a DEDUCT transaction.
     */
    private void commitReservation(InventoryTransaction reserveTx) {
        // Find the inventory level
        List<InventoryLevel> levels = inventoryDao.findInventoryLevels();
        InventoryLevel level = levels.stream()
            .filter(l -> l.getWarehouse() != null && l.getWarehouse().getId().equals(reserveTx.getWarehouse().getId()))
            .filter(l -> l.getProductVariant() != null && l.getProductVariant().getId().equals(reserveTx.getProductVariant().getId()))
            .findFirst()
            .orElseThrow(() -> new com.krishisheba.common.exception.BadRequestException(
                "Inventory level not found for reservation"));

        int quantity = reserveTx.getQuantityChange();

        // Calculate new quantities
        int beforeAvailable = level.getAvailableQty();
        int beforeReserved = level.getReservedQty();
        int afterAvailable = beforeAvailable - quantity;
        int afterReserved = beforeReserved - quantity;

        // Validate we won't go negative
        if (afterAvailable < 0 || afterReserved < 0) {
            log.error("Invalid commit: would make quantities negative. available: {}->{}, reserved: {}->{}",
                beforeAvailable, afterAvailable, beforeReserved, afterReserved);
            throw new com.krishisheba.common.exception.BadRequestException("Cannot commit more than reserved");
        }

        // Update inventory level
        level.setAvailableQty(afterAvailable);
        level.setReservedQty(afterReserved);
        inventoryDao.update(level);

        // Create DEDUCT transaction
        InventoryTransaction deductTx = new InventoryTransaction();
        deductTx.setTransactionCode(generateTransactionCode("DEDUCT"));
        deductTx.setProductVariant(reserveTx.getProductVariant());
        deductTx.setWarehouse(reserveTx.getWarehouse());
        deductTx.setTransactionType("DEDUCT");
        deductTx.setReferenceType(reserveTx.getReferenceType());
        deductTx.setReferenceId(reserveTx.getReferenceId());
        deductTx.setQuantityChange(-quantity); // Negative for deduction
        deductTx.setBeforeQuantity(beforeAvailable);
        deductTx.setAfterQuantity(afterAvailable);
        deductTx.setNotes(String.format("Committed reservation %d for %s:%s",
            reserveTx.getId(), reserveTx.getReferenceType(), reserveTx.getReferenceId()));

        inventoryDao.save(deductTx);

        log.info("Reservation committed: variant={}, warehouse={}, quantity={}",
            reserveTx.getProductVariant().getId(), reserveTx.getWarehouse().getId(), quantity);
    }

    /**
     * Generates a unique transaction code.
     */
    private String generateTransactionCode(String type) {
        return String.format("%s-%d", type, System.currentTimeMillis());
    }

    private Warehouse warehouse(Long id) { return id == null ? null : inventoryDao.findWarehouse(id); }
    private Company company(Long id) { return id == null ? null : companyDao.findById(id); }
    private Product product(Long id) { return id == null ? null : productDao.findProduct(id); }
    private ProductVariant productVariant(Long id) { return id == null ? null : productDao.findVariant(id); }

    private boolean matchesLevel(InventoryLevel level, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) return true;
        return filters.entrySet().stream().allMatch(entry -> switch (entry.getKey()) {
            case "warehouseId" -> level.getWarehouse() != null && entry.getValue().equals(String.valueOf(level.getWarehouse().getId()));
            case "productId" -> level.getProduct() != null && entry.getValue().equals(String.valueOf(level.getProduct().getId()));
            case "productVariantId" -> level.getProductVariant() != null && entry.getValue().equals(String.valueOf(level.getProductVariant().getId()));
            case "lifecycleStatus", "status" -> entry.getValue().equalsIgnoreCase(level.getLifecycleStatus()) || entry.getValue().equalsIgnoreCase(level.getStatus());
            default -> true;
        });
    }

    private boolean matchesTransaction(InventoryTransaction transaction, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) return true;
        return filters.entrySet().stream().allMatch(entry -> switch (entry.getKey()) {
            case "warehouseId" -> transaction.getWarehouse() != null && entry.getValue().equals(String.valueOf(transaction.getWarehouse().getId()));
            case "productId" -> transaction.getProduct() != null && entry.getValue().equals(String.valueOf(transaction.getProduct().getId()));
            case "variantId" -> transaction.getProductVariant() != null && entry.getValue().equals(String.valueOf(transaction.getProductVariant().getId()));
            case "transactionType" -> entry.getValue().equalsIgnoreCase(transaction.getTransactionType());
            default -> true;
        });
    }
}
