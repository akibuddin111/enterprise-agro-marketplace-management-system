package com.krishisheba.cart.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.cart.dao.CartDao;
import com.krishisheba.cart.dto.CartItemRequest;
import com.krishisheba.cart.dto.CartItemResponse;
import com.krishisheba.cart.dto.CartRequest;
import com.krishisheba.cart.dto.CartResponse;
import com.krishisheba.cart.entity.Cart;
import com.krishisheba.cart.entity.CartItem;
import com.krishisheba.cart.mapper.CartMapper;
import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.entity.Company;
import com.krishisheba.product.dao.ProductDao;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductVariant;

@Service
public class CartService {

    private final CartDao cartDao;
    private final CompanyDao companyDao;
    private final ProductDao productDao;
    private final CartMapper mapper;

    public CartService(CartDao cartDao, CompanyDao companyDao, ProductDao productDao, CartMapper mapper) {
        this.cartDao = cartDao;
        this.companyDao = companyDao;
        this.productDao = productDao;
        this.mapper = mapper;
    }

    public List<CartResponse> getCarts() {
        return cartDao.findCarts().stream().map(mapper::toResponse).toList();
    }

    public CartResponse getCart(Long id) {
        return mapper.toResponse(cartDao.findCart(id));
    }

    public CartResponse createCart(CartRequest request) {
        return mapper.toResponse(cartDao.save(mapper.toCart(request, company(request.companyId()))));
    }

    public CartResponse updateCart(Long id, CartRequest request) {
        Cart cart = cartDao.findCart(id);
        mapper.updateCart(cart, request, request.companyId() == null ? cart.getCompany() : company(request.companyId()));
        cartDao.update(cart);
        return mapper.toResponse(cart);
    }

    public void deleteCart(Long id) {
        cartDao.delete(cartDao.findCart(id));
    }

    public List<CartItemResponse> getCartItems(Long cartId) {
        return cartDao.findCartItems(cartId).stream().map(mapper::toResponse).toList();
    }

    public CartItemResponse getCartItem(Long id) {
        return mapper.toResponse(cartDao.findCartItem(id));
    }

    public CartItemResponse createCartItem(CartItemRequest request) {
        CartItem item = mapper.toCartItem(request, cart(request.cartId()), product(request.productId()), variant(request.variantId()));
        return mapper.toResponse(cartDao.save(item));
    }

    public CartItemResponse updateCartItem(Long id, CartItemRequest request) {
        CartItem item = cartDao.findCartItem(id);
        Cart cart = request.cartId() == null ? item.getCart() : cart(request.cartId());
        Product product = request.productId() == null ? item.getProduct() : product(request.productId());
        ProductVariant variant = request.variantId() == null ? item.getVariant() : variant(request.variantId());
        mapper.updateCartItem(item, request, cart, product, variant);
        cartDao.update(item);
        return mapper.toResponse(item);
    }

    public void deleteCartItem(Long id) {
        cartDao.delete(cartDao.findCartItem(id));
    }

    private Cart cart(Long id) { return id == null ? null : cartDao.findCart(id); }
    private Company company(Long id) { return id == null ? null : companyDao.findById(id); }
    private Product product(Long id) { return id == null ? null : productDao.findProduct(id); }
    private ProductVariant variant(Long id) { return id == null ? null : productDao.findVariant(id); }
}
