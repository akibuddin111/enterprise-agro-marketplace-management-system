package com.krishisheba.shipment.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.inventory.dao.InventoryDao;
import com.krishisheba.inventory.entity.Warehouse;
import com.krishisheba.order.dao.OrderDao;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.shipment.dao.ShipmentDao;
import com.krishisheba.shipment.dto.ShipmentItemRequest;
import com.krishisheba.shipment.dto.ShipmentRequest;
import com.krishisheba.shipment.dto.ShipmentResponse;
import com.krishisheba.shipment.dto.ShipmentTrackingRequest;
import com.krishisheba.shipment.entity.Shipment;
import com.krishisheba.shipment.entity.ShipmentItem;
import com.krishisheba.shipment.entity.ShipmentStatusHistory;
import com.krishisheba.shipment.mapper.ShipmentMapper;
import com.krishisheba.vendor.dao.VendorDao;
import com.krishisheba.vendor.entity.Vendor;

@Service
public class ShipmentService {

    private final ShipmentDao shipmentDao;
    private final OrderDao orderDao;
    private final VendorDao vendorDao;
    private final InventoryDao inventoryDao;
    private final CompanyDao companyDao;
    private final ProductDao productDao;
    private final ShipmentMapper mapper;

    public ShipmentService(ShipmentDao shipmentDao, OrderDao orderDao, VendorDao vendorDao, InventoryDao inventoryDao, CompanyDao companyDao, ProductDao productDao, ShipmentMapper mapper) {
        this.shipmentDao = shipmentDao;
        this.orderDao = orderDao;
        this.vendorDao = vendorDao;
        this.inventoryDao = inventoryDao;
        this.companyDao = companyDao;
        this.productDao = productDao;
        this.mapper = mapper;
    }

    public List<ShipmentResponse> getShipments() {
        return shipmentDao.findShipments().stream().map(this::toResponse).toList();
    }

    public ShipmentResponse getShipment(Long id) {
        return toResponse(shipmentDao.findShipment(id));
    }

    public ShipmentResponse createShipment(ShipmentRequest request) {
        Shipment shipment = mapper.toShipment(request, order(request.orderId()), vendor(request.vendorId()), warehouse(request.warehouseId()), company(request.companyId()));
        shipmentDao.save(shipment);
        saveChildren(shipment, request.items(), request.trackingHistory());
        return getShipment(shipment.getId());
    }

    public ShipmentResponse updateShipment(Long id, ShipmentRequest request) {
        Shipment shipment = shipmentDao.findShipment(id);
        Order order = request.orderId() == null ? shipment.getOrder() : order(request.orderId());
        Vendor vendor = request.vendorId() == null ? shipment.getVendor() : vendor(request.vendorId());
        Warehouse warehouse = request.warehouseId() == null ? shipment.getWarehouse() : warehouse(request.warehouseId());
        Company company = request.companyId() == null ? shipment.getCompany() : company(request.companyId());
        mapper.updateShipment(shipment, request, order, vendor, warehouse, company);
        shipmentDao.update(shipment);
        shipmentDao.deleteShipmentItems(id);
        shipmentDao.deleteShipmentTrackingHistory(id);
        saveChildren(shipment, request.items(), request.trackingHistory());
        return getShipment(id);
    }

    public void deleteShipment(Long id) {
        shipmentDao.deleteShipmentItems(id);
        shipmentDao.deleteShipmentTrackingHistory(id);
        shipmentDao.delete(shipmentDao.findShipment(id));
    }

    private void saveChildren(Shipment shipment, List<ShipmentItemRequest> itemRequests, List<ShipmentTrackingRequest> trackingRequests) {
        if (itemRequests != null) {
            for (ShipmentItemRequest itemRequest : itemRequests) {
                shipmentDao.save(mapper.toShipmentItem(shipment, itemRequest, orderItem(itemRequest.orderItemId()), productVariant(itemRequest.productVariantId())));
            }
        }
        if (trackingRequests != null) {
            for (ShipmentTrackingRequest trackingRequest : trackingRequests) {
                shipmentDao.save(mapper.toShipmentTracking(shipment, trackingRequest));
            }
        }
    }

    private ShipmentResponse toResponse(Shipment shipment) {
        List<ShipmentItem> items = shipmentDao.findShipmentItems(shipment.getId());
        List<ShipmentStatusHistory> tracking = shipmentDao.findShipmentTrackingHistory(shipment.getId());
        return mapper.toResponse(shipment, items, tracking);
    }

    private Order order(Long id) { return id == null ? null : orderDao.findOrder(id); }
    private Vendor vendor(Long id) { return id == null ? null : vendorDao.findById(id); }
    private Warehouse warehouse(Long id) { return id == null ? null : inventoryDao.findWarehouse(id); }
    private Company company(Long id) { return id == null ? null : companyDao.findById(id); }
    private OrderItem orderItem(Long id) { return id == null ? null : orderDao.findOrderItem(id); }
    private ProductVariant productVariant(Long id) { return id == null ? null : productDao.findVariant(id); }
}
