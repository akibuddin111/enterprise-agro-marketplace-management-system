package com.krishisheba.catalog.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.catalog.entity.Brand;
import com.krishisheba.catalog.entity.Category;
import com.krishisheba.catalog.entity.ProductAttribute;
import com.krishisheba.catalog.entity.ProductAttributeValue;
import com.krishisheba.catalog.entity.Subcategory;
import com.krishisheba.catalog.entity.Unit;
import com.krishisheba.common.exception.ResourceNotFoundException;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class CatalogDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Category> findCategories() {
        return entityManager.createQuery("select c from Category c order by c.sortOrder asc, c.id desc", Category.class).getResultList();
    }

    public Category findCategory(Long id) {
        return find(Category.class, id, "Category");
    }

    public List<Subcategory> findSubcategories() {
        return entityManager.createQuery("select s from Subcategory s left join fetch s.category order by s.sortOrder asc, s.id desc", Subcategory.class).getResultList();
    }

    public Subcategory findSubcategory(Long id) {
        return find(Subcategory.class, id, "Subcategory");
    }

    public List<Brand> findBrands() {
        return entityManager.createQuery("select b from Brand b order by b.id desc", Brand.class).getResultList();
    }

    public Brand findBrand(Long id) {
        return find(Brand.class, id, "Brand");
    }

    public List<Unit> findUnits() {
        return entityManager.createQuery("select u from Unit u order by u.id desc", Unit.class).getResultList();
    }

    public Unit findUnit(Long id) {
        return find(Unit.class, id, "Unit");
    }

    public List<ProductAttribute> findProductAttributes() {
        return entityManager.createQuery("select a from ProductAttribute a order by a.id desc", ProductAttribute.class).getResultList();
    }

    public ProductAttribute findProductAttribute(Long id) {
        return find(ProductAttribute.class, id, "Product attribute");
    }

    public List<ProductAttributeValue> findProductAttributeValues() {
        return entityManager.createQuery("select v from ProductAttributeValue v left join fetch v.attribute order by v.sortOrder asc, v.id desc", ProductAttributeValue.class).getResultList();
    }

    public ProductAttributeValue findProductAttributeValue(Long id) {
        return find(ProductAttributeValue.class, id, "Product attribute value");
    }

    @Transactional
    public <T> T save(T entity) {
        entityManager.persist(entity);
        return entity;
    }

    @Transactional
    public <T> T update(T entity) {
        return entityManager.merge(entity);
    }

    @Transactional
    public void delete(Object entity) {
        entityManager.remove(entityManager.contains(entity) ? entity : entityManager.merge(entity));
    }

    private <T> T find(Class<T> entityClass, Long id, String label) {
        T entity = entityManager.find(entityClass, id);
        if (entity == null) {
            throw new ResourceNotFoundException(label + " not found with id " + id);
        }
        return entity;
    }
}
