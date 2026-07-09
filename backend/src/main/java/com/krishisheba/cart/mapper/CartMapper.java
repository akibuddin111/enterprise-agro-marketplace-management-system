package com.krishisheba.cart.mapper;

import java.math.BigDecimal;

import org.springframework.stereotype.Component;

import com.krishisheba.cart.dto.CartItemRequest;
import com.krishisheba.cart.dto.CartItemResponse;
import com.krishisheba.cart.dto.CartRequest;
import com.krishisheba.cart.dto.CartResponse;
import com.krishisheba.cart.entity.Cart;
import com.krishisheba.cart.entity.CartItem;
import com.krishisheba.company.entity.Company;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;

@Component
public class CartMapper {

    public Cart toCart(CartRequest request, Company company) {
        Cart cart = new Cart();
        updateCart(cart, request, company);
        return cart;
    }

    public void updateCart(Cart cart, CartRequest request, Company company) {
        cart.setCartCode(valueOrCurrent(request.cartCode(), cart.getCartCode()));
        cart.setCompany(company);
        cart.setUserId(request.userId());
        cart.setUserName(request.userName());
        cart.setStatus(valueOrDefault(request.status(), cart.getStatus()));
    }

    public CartResponse toResponse(Cart cart) {
        return new CartResponse(cart.getId(), cart.getCartCode(),
                cart.getCompany() == null ? null : cart.getCompany().getId(),
                cart.getCompany() == null ? null : cart.getCompany().getCompanyName(),
                cart.getUserId(), cart.getUserName(), cart.getStatus(),
                cart.getCreatedAt(), cart.getUpdatedAt());
    }

    public CartItem toCartItem(CartItemRequest request, Cart cart, Product product, ProductVariant variant) {
        CartItem item = new CartItem();
        updateCartItem(item, request, cart, product, variant);
        return item;
    }

    public void updateCartItem(CartItem item, CartItemRequest request, Cart cart, Product product, ProductVariant variant) {
        item.setCart(cart);
        item.setProduct(product);
        item.setVariant(variant);
        item.setQuantity(request.quantity() == null ? item.getQuantity() : request.quantity());
        item.setUnitPrice(request.unitPrice());
        item.setDiscountAmount(BigDecimal.ZERO);
        item.setTaxAmount(BigDecimal.ZERO);
        if (request.unitPrice() != null && request.quantity() != null) {
            item.setLineTotal(request.unitPrice().multiply(BigDecimal.valueOf(request.quantity())));
        }
    }

    public CartItemResponse toResponse(CartItem item) {
        return new CartItemResponse(item.getId(),
                item.getCart() == null ? null : item.getCart().getId(),
                item.getProduct() == null ? null : item.getProduct().getId(),
                item.getProduct() == null ? null : item.getProduct().getName(),
                item.getVariant() == null ? null : item.getVariant().getId(),
                item.getVariant() == null ? null : item.getVariant().getVariantCode(),
                item.getQuantity(), item.getUnitPrice(), item.getCreatedAt(), item.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }
}
