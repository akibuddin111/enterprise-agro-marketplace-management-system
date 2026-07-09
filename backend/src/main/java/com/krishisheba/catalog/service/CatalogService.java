package com.krishisheba.catalog.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.catalog.dao.CatalogDao;
import com.krishisheba.catalog.dto.BrandRequest;
import com.krishisheba.catalog.dto.BrandResponse;
import com.krishisheba.catalog.dto.CategoryRequest;
import com.krishisheba.catalog.dto.CategoryResponse;
import com.krishisheba.catalog.dto.ProductAttributeRequest;
import com.krishisheba.catalog.dto.ProductAttributeResponse;
import com.krishisheba.catalog.dto.ProductAttributeValueRequest;
import com.krishisheba.catalog.dto.ProductAttributeValueResponse;
import com.krishisheba.catalog.dto.SubcategoryRequest;
import com.krishisheba.catalog.dto.SubcategoryResponse;
import com.krishisheba.catalog.dto.UnitRequest;
import com.krishisheba.catalog.dto.UnitResponse;
import com.krishisheba.catalog.entity.Brand;
import com.krishisheba.catalog.entity.Category;
import com.krishisheba.catalog.entity.ProductAttribute;
import com.krishisheba.catalog.entity.ProductAttributeValue;
import com.krishisheba.catalog.entity.Subcategory;
import com.krishisheba.catalog.entity.Unit;
import com.krishisheba.catalog.mapper.CatalogMapper;

@Service
public class CatalogService {

    private final CatalogDao dao;
    private final CatalogMapper mapper;

    public CatalogService(CatalogDao dao, CatalogMapper mapper) {
        this.dao = dao;
        this.mapper = mapper;
    }

    public List<CategoryResponse> getCategories() {
        return dao.findCategories().stream().map(mapper::toResponse).toList();
    }

    public CategoryResponse getCategory(Long id) {
        return mapper.toResponse(dao.findCategory(id));
    }

    public CategoryResponse createCategory(CategoryRequest request) {
        return mapper.toResponse(dao.save(mapper.toCategory(request)));
    }

    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        Category category = dao.findCategory(id);
        mapper.updateCategory(category, request);
        return mapper.toResponse(dao.update(category));
    }

    public void deleteCategory(Long id) {
        dao.delete(dao.findCategory(id));
    }

    public List<SubcategoryResponse> getSubcategories() {
        return dao.findSubcategories().stream().map(mapper::toResponse).toList();
    }

    public SubcategoryResponse getSubcategory(Long id) {
        return mapper.toResponse(dao.findSubcategory(id));
    }

    public SubcategoryResponse createSubcategory(SubcategoryRequest request) {
        Category category = request.categoryId() == null ? null : dao.findCategory(request.categoryId());
        return mapper.toResponse(dao.save(mapper.toSubcategory(request, category)));
    }

    public SubcategoryResponse updateSubcategory(Long id, SubcategoryRequest request) {
        Subcategory subcategory = dao.findSubcategory(id);
        Category category = request.categoryId() == null ? subcategory.getCategory() : dao.findCategory(request.categoryId());
        mapper.updateSubcategory(subcategory, request, category);
        return mapper.toResponse(dao.update(subcategory));
    }

    public void deleteSubcategory(Long id) {
        dao.delete(dao.findSubcategory(id));
    }

    public List<BrandResponse> getBrands() {
        return dao.findBrands().stream().map(mapper::toResponse).toList();
    }

    public BrandResponse getBrand(Long id) {
        return mapper.toResponse(dao.findBrand(id));
    }

    public BrandResponse createBrand(BrandRequest request) {
        return mapper.toResponse(dao.save(mapper.toBrand(request)));
    }

    public BrandResponse updateBrand(Long id, BrandRequest request) {
        Brand brand = dao.findBrand(id);
        mapper.updateBrand(brand, request);
        return mapper.toResponse(dao.update(brand));
    }

    public void deleteBrand(Long id) {
        dao.delete(dao.findBrand(id));
    }

    public List<UnitResponse> getUnits() {
        return dao.findUnits().stream().map(mapper::toResponse).toList();
    }

    public UnitResponse getUnit(Long id) {
        return mapper.toResponse(dao.findUnit(id));
    }

    public UnitResponse createUnit(UnitRequest request) {
        return mapper.toResponse(dao.save(mapper.toUnit(request)));
    }

    public UnitResponse updateUnit(Long id, UnitRequest request) {
        Unit unit = dao.findUnit(id);
        mapper.updateUnit(unit, request);
        return mapper.toResponse(dao.update(unit));
    }

    public void deleteUnit(Long id) {
        dao.delete(dao.findUnit(id));
    }

    public List<ProductAttributeResponse> getProductAttributes() {
        return dao.findProductAttributes().stream().map(mapper::toResponse).toList();
    }

    public ProductAttributeResponse getProductAttribute(Long id) {
        return mapper.toResponse(dao.findProductAttribute(id));
    }

    public ProductAttributeResponse createProductAttribute(ProductAttributeRequest request) {
        return mapper.toResponse(dao.save(mapper.toProductAttribute(request)));
    }

    public ProductAttributeResponse updateProductAttribute(Long id, ProductAttributeRequest request) {
        ProductAttribute attribute = dao.findProductAttribute(id);
        mapper.updateProductAttribute(attribute, request);
        return mapper.toResponse(dao.update(attribute));
    }

    public List<ProductAttributeValueResponse> getProductAttributeValues() {
        return dao.findProductAttributeValues().stream().map(mapper::toResponse).toList();
    }

    public ProductAttributeValueResponse getProductAttributeValue(Long id) {
        return mapper.toResponse(dao.findProductAttributeValue(id));
    }

    public ProductAttributeValueResponse createProductAttributeValue(ProductAttributeValueRequest request) {
        ProductAttribute attribute = request.attributeId() == null ? null : dao.findProductAttribute(request.attributeId());
        return mapper.toResponse(dao.save(mapper.toProductAttributeValue(request, attribute)));
    }

    public ProductAttributeValueResponse updateProductAttributeValue(Long id, ProductAttributeValueRequest request) {
        ProductAttributeValue value = dao.findProductAttributeValue(id);
        ProductAttribute attribute = request.attributeId() == null ? value.getAttribute() : dao.findProductAttribute(request.attributeId());
        mapper.updateProductAttributeValue(value, request, attribute);
        return mapper.toResponse(dao.update(value));
    }
}
