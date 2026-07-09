package com.krishisheba.inventory.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.company.entity.Company;
import com.krishisheba.inventory.dto.InventoryLevelRequest;
import com.krishisheba.inventory.dto.InventoryLevelResponse;
import com.krishisheba.inventory.dto.InventoryTransactionRequest;
import com.krishisheba.inventory.dto.InventoryTransactionResponse;
import com.krishisheba.inventory.dto.WarehouseRequest;
import com.krishisheba.inventory.dto.WarehouseResponse;
import com.krishisheba.inventory.entity.InventoryLevel;
import com.krishisheba.inventory.entity.InventoryTransaction;
import com.krishisheba.inventory.entity.Warehouse;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;

@Component
public class InventoryMapper {

    public Warehouse toWarehouse(WarehouseRequest request, Company company) {
        Warehouse warehouse = new Warehouse();
        updateWarehouse(warehouse, request, company);
        return warehouse;
    }

    public void updateWarehouse(Warehouse warehouse, WarehouseRequest request, Company company) {
        warehouse.setWarehouseCode(valueOrCurrent(request.warehouseCode(), warehouse.getWarehouseCode()));
        warehouse.setCompany(company);
        warehouse.setWarehouseName(valueOrCurrent(request.warehouseName(), warehouse.getWarehouseName()));
        warehouse.setLocation(request.location());
        warehouse.setStatus(valueOrDefault(request.status(), warehouse.getStatus()));
    }

    public WarehouseResponse toResponse(Warehouse warehouse) {
        return new WarehouseResponse(warehouse.getId(), warehouse.getWarehouseCode(),
                warehouse.getCompany() == null ? null : warehouse.getCompany().getId(),
                warehouse.getCompany() == null ? null : warehouse.getCompany().getCompanyName(),
                warehouse.getWarehouseName(), warehouse.getLocation(), warehouse.getStatus(),
                warehouse.getCreatedAt(), warehouse.getUpdatedAt());
    }

    public InventoryLevel toInventoryLevel(InventoryLevelRequest request, Product product, ProductVariant productVariant, Warehouse warehouse) {
        InventoryLevel level = new InventoryLevel();
        updateInventoryLevel(level, request, product, productVariant, warehouse);
        return level;
    }

    public void updateInventoryLevel(InventoryLevel level, InventoryLevelRequest request, Product product, ProductVariant productVariant, Warehouse warehouse) {
        level.setProduct(product);
        level.setProductVariant(productVariant);
        level.setWarehouse(warehouse);
        level.setAvailableQty(defaultInt(request.availableQty(), level.getAvailableQty()));
        level.setReservedQty(defaultInt(request.reservedQty(), level.getReservedQty()));
        level.setDamagedQty(defaultInt(request.damagedQty(), level.getDamagedQty()));
        level.setReorderLevel(defaultInt(request.reorderLevel(), level.getReorderLevel()));
        level.setLifecycleStatus(valueOrDefault(request.lifecycleStatus(), level.getLifecycleStatus()));
        level.setStatus(valueOrDefault(request.status(), level.getStatus()));
    }

    public InventoryLevelResponse toResponse(InventoryLevel level) {
        return new InventoryLevelResponse(level.getId(),
                level.getProduct() == null ? null : level.getProduct().getId(),
                level.getProduct() == null ? null : level.getProduct().getName(),
                level.getProductVariant() == null ? null : level.getProductVariant().getId(),
                level.getProductVariant() == null ? null : level.getProductVariant().getVariantCode(),
                level.getWarehouse() == null ? null : level.getWarehouse().getId(),
                level.getWarehouse() == null ? null : level.getWarehouse().getWarehouseName(),
                level.getAvailableQty(), level.getReservedQty(), level.getDamagedQty(), level.getReorderLevel(),
                level.getLifecycleStatus(), level.getStatus(), level.getCreatedAt(), level.getUpdatedAt());
    }

    public InventoryTransaction toInventoryTransaction(InventoryTransactionRequest request, Product product, ProductVariant productVariant, Warehouse warehouse) {
        InventoryTransaction transaction = new InventoryTransaction();
        updateInventoryTransaction(transaction, request, product, productVariant, warehouse);
        return transaction;
    }

    public void updateInventoryTransaction(InventoryTransaction transaction, InventoryTransactionRequest request, Product product, ProductVariant productVariant, Warehouse warehouse) {
        transaction.setProduct(product);
        transaction.setProductVariant(productVariant);
        transaction.setWarehouse(warehouse);
        transaction.setTransactionCode(transaction.getTransactionCode() == null ? generateCode() : transaction.getTransactionCode());
        transaction.setTransactionType(request.transactionType());
        transaction.setReferenceType(request.referenceType());
        transaction.setReferenceId(request.referenceId());
        transaction.setQuantityChange(defaultInt(request.quantityChange(), transaction.getQuantityChange()));
        transaction.setBeforeQuantity(defaultInt(request.beforeQuantity(), transaction.getBeforeQuantity()));
        transaction.setAfterQuantity(defaultInt(request.afterQuantity(), transaction.getAfterQuantity()));
        transaction.setNotes(request.notes());
    }

    public InventoryTransactionResponse toResponse(InventoryTransaction transaction) {
        return new InventoryTransactionResponse(transaction.getId(), transaction.getTransactionCode(),
                transaction.getProduct() == null ? null : transaction.getProduct().getId(),
                transaction.getProduct() == null ? null : transaction.getProduct().getName(),
                transaction.getProductVariant() == null ? null : transaction.getProductVariant().getId(),
                transaction.getProductVariant() == null ? null : transaction.getProductVariant().getVariantCode(),
                transaction.getWarehouse() == null ? null : transaction.getWarehouse().getId(),
                transaction.getWarehouse() == null ? null : transaction.getWarehouse().getWarehouseName(),
                transaction.getTransactionType(), transaction.getReferenceType(), transaction.getReferenceId(),
                transaction.getQuantityChange(), transaction.getBeforeQuantity(), transaction.getAfterQuantity(),
                transaction.getNotes(), transaction.getCreatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }

    private Integer defaultInt(Integer value, Integer current) {
        return value == null ? current : value;
    }

    private String generateCode() {
        return "ITX-" + System.currentTimeMillis();
    }
}
