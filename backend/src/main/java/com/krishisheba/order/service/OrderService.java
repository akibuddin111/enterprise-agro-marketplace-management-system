package com.krishisheba.order.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.order.dao.OrderDao;
import com.krishisheba.order.dto.OrderItemRequest;
import com.krishisheba.order.dto.OrderItemResponse;
import com.krishisheba.order.dto.OrderRequest;
import com.krishisheba.order.dto.OrderResponse;
import com.krishisheba.order.entity.Order;
import com.krishisheba.order.entity.OrderItem;
import com.krishisheba.order.mapper.OrderMapper;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.quotation.dao.QuotationDao;
import com.krishisheba.quotation.entity.Quotation;

@Service
public class OrderService {

    private final OrderDao orderDao;
    private final CompanyDao companyDao;
    private final QuotationDao quotationDao;
    private final ProductDao productDao;
    private final OrderMapper mapper;

    public OrderService(OrderDao orderDao, CompanyDao companyDao, QuotationDao quotationDao, ProductDao productDao, OrderMapper mapper) {
        this.orderDao = orderDao;
        this.companyDao = companyDao;
        this.quotationDao = quotationDao;
        this.productDao = productDao;
        this.mapper = mapper;
    }

    public List<OrderResponse> getOrders() {
        return orderDao.findOrders().stream().map(mapper::toResponse).toList();
    }

    public OrderResponse getOrder(Long id) {
        return mapper.toResponse(orderDao.findOrder(id));
    }

    public OrderResponse createOrder(OrderRequest request) {
        Order order = mapper.toOrder(request, company(request.companyId()), quotation(request.quotationId()));
        return mapper.toResponse(orderDao.save(order));
    }

    public OrderResponse updateOrder(Long id, OrderRequest request) {
        Order order = orderDao.findOrder(id);
        Company company = request.companyId() == null ? order.getCompany() : company(request.companyId());
        Quotation quotation = request.quotationId() == null ? order.getQuotation() : quotation(request.quotationId());
        mapper.updateOrder(order, request, company, quotation);
        orderDao.update(order);
        return mapper.toResponse(order);
    }

    public void deleteOrder(Long id) {
        orderDao.deleteOrderItemsByOrderId(id);
        orderDao.delete(orderDao.findOrder(id));
    }

    public List<OrderItemResponse> getOrderItems(Long orderId) {
        return orderDao.findOrderItems(orderId).stream().map(mapper::toResponse).toList();
    }

    public OrderItemResponse getOrderItem(Long id) {
        return mapper.toResponse(orderDao.findOrderItem(id));
    }

    public OrderItemResponse createOrderItem(OrderItemRequest request) {
        ProductVariant variant = variant(request.variantId());
        Product product = variant == null ? null : variant.getProduct();
        OrderItem item = mapper.toOrderItem(request, order(request.orderId()), product, variant);
        return mapper.toResponse(orderDao.save(item));
    }

    public OrderItemResponse updateOrderItem(Long id, OrderItemRequest request) {
        OrderItem item = orderDao.findOrderItem(id);
        Order order = request.orderId() == null ? item.getOrder() : order(request.orderId());
        ProductVariant variant = request.variantId() == null ? item.getVariant() : variant(request.variantId());
        Product product = variant == null ? item.getProduct() : variant.getProduct();
        mapper.updateOrderItem(item, request, order, product, variant);
        orderDao.update(item);
        return mapper.toResponse(item);
    }

    public void deleteOrderItem(Long id) {
        orderDao.delete(orderDao.findOrderItem(id));
    }

    private Company company(Long id) {
        return id == null ? null : companyDao.findById(id);
    }

    private Quotation quotation(Long id) {
        return id == null ? null : quotationDao.findQuotation(id);
    }

    private Order order(Long id) {
        return id == null ? null : orderDao.findOrder(id);
    }

    private ProductVariant variant(Long id) {
        return id == null ? null : productDao.findVariant(id);
    }
}
