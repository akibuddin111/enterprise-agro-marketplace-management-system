package com.krishisheba.product.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductMedia;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.product.entity.ProductVariantAttribute;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class ProductDao {
    @PersistenceContext
    private EntityManager entityManager;

    public List<Product> findProducts() {
        return entityManager.createQuery("select p from Product p left join fetch p.vendor left join fetch p.category left join fetch p.subcategory left join fetch p.brand left join fetch p.unit order by p.id desc", Product.class).getResultList();
    }
    public Product findProduct(Long id) {
        List<Product> items = entityManager.createQuery("select p from Product p left join fetch p.vendor left join fetch p.category left join fetch p.subcategory left join fetch p.brand left join fetch p.unit where p.id=:id", Product.class).setParameter("id", id).getResultList();
        if (items.isEmpty()) throw new ResourceNotFoundException("Product not found with id " + id);
        return items.get(0);
    }
    public List<ProductVariant> findVariants(Long productId) {
        String jpql = "select v from ProductVariant v left join fetch v.product";
        if (productId != null) jpql += " where v.product.id = :productId";
        jpql += " order by v.id desc";
        var query = entityManager.createQuery(jpql, ProductVariant.class);
        if (productId != null) query.setParameter("productId", productId);
        return query.getResultList();
    }
    public ProductVariant findVariant(Long id) { return find(ProductVariant.class, id, "Product variant"); }
    public List<ProductMedia> findMedia(Long productId) {
        String jpql = "select m from ProductMedia m left join fetch m.product left join fetch m.variant";
        if (productId != null) jpql += " where m.product.id = :productId";
        jpql += " order by m.sortOrder asc, m.id desc";
        var query = entityManager.createQuery(jpql, ProductMedia.class);
        if (productId != null) query.setParameter("productId", productId);
        return query.getResultList();
    }
    public ProductMedia findMediaById(Long id) { return find(ProductMedia.class, id, "Product media"); }
    public List<ProductVariantAttribute> findVariantAttributes(Long variantId) {
        String jpql = "select a from ProductVariantAttribute a left join fetch a.variant left join fetch a.attribute left join fetch a.attributeValue";
        if (variantId != null) jpql += " where a.variant.id = :variantId";
        jpql += " order by a.id desc";
        var query = entityManager.createQuery(jpql, ProductVariantAttribute.class);
        if (variantId != null) query.setParameter("variantId", variantId);
        return query.getResultList();
    }
    public ProductVariantAttribute findVariantAttribute(Long id) { return find(ProductVariantAttribute.class, id, "Product variant attribute"); }

    @Transactional public <T> T save(T entity) { entityManager.persist(entity); return entity; }
    @Transactional public <T> T update(T entity) { return entityManager.merge(entity); }
    @Transactional public void delete(Object entity) { entityManager.remove(entityManager.contains(entity) ? entity : entityManager.merge(entity)); }

    private <T> T find(Class<T> entityClass, Long id, String label) {
        T entity = entityManager.find(entityClass, id);
        if (entity == null) throw new ResourceNotFoundException(label + " not found with id " + id);
        return entity;
    }
}
