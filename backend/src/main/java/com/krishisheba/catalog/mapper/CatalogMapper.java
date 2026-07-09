package com.krishisheba.catalog.mapper;

import org.springframework.stereotype.Component;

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

@Component
public class CatalogMapper {

    public Category toCategory(CategoryRequest request) {
        Category category = new Category();
        updateCategory(category, request);
        return category;
    }

    public void updateCategory(Category category, CategoryRequest request) {
        category.setCategoryCode(valueOrCurrent(request.categoryCode(), category.getCategoryCode()));
        category.setName(valueOrCurrent(request.name(), category.getName()));
        category.setSlug(valueOrDefault(request.slug(), slug(category.getName())));
        category.setDescription(request.description());
        category.setImageUrl(request.imageUrl());
        category.setSortOrder(request.sortOrder());
        category.setApprovalStatus(valueOrDefault(request.approvalStatus(), category.getApprovalStatus()));
        category.setStatus(valueOrDefault(request.status(), category.getStatus()));
    }

    public CategoryResponse toResponse(Category category) {
        return new CategoryResponse(category.getId(), category.getCategoryCode(), category.getName(), category.getSlug(),
                category.getDescription(), category.getImageUrl(), category.getSortOrder(), category.getApprovalStatus(),
                category.getStatus(), category.getCreatedAt(), category.getUpdatedAt());
    }

    public Subcategory toSubcategory(SubcategoryRequest request, Category category) {
        Subcategory subcategory = new Subcategory();
        updateSubcategory(subcategory, request, category);
        return subcategory;
    }

    public void updateSubcategory(Subcategory subcategory, SubcategoryRequest request, Category category) {
        String name = valueOrDefault(request.subcategoryName(), request.name());
        subcategory.setSubcategoryCode(valueOrCurrent(request.subcategoryCode(), subcategory.getSubcategoryCode()));
        subcategory.setCategory(category);
        subcategory.setName(valueOrCurrent(name, subcategory.getName()));
        subcategory.setSlug(valueOrDefault(request.slug(), slug(subcategory.getName())));
        subcategory.setDescription(request.description());
        subcategory.setSortOrder(request.sortOrder());
        subcategory.setApprovalStatus(valueOrDefault(request.approvalStatus(), subcategory.getApprovalStatus()));
        subcategory.setStatus(valueOrDefault(request.status(), subcategory.getStatus()));
    }

    public SubcategoryResponse toResponse(Subcategory subcategory) {
        Category category = subcategory.getCategory();
        return new SubcategoryResponse(subcategory.getId(), subcategory.getSubcategoryCode(),
                category == null ? null : category.getId(), category == null ? null : category.getName(),
                subcategory.getName(), subcategory.getName(), subcategory.getSlug(), subcategory.getDescription(),
                subcategory.getSortOrder(), subcategory.getApprovalStatus(), subcategory.getStatus(),
                subcategory.getCreatedAt(), subcategory.getUpdatedAt());
    }

    public Brand toBrand(BrandRequest request) {
        Brand brand = new Brand();
        updateBrand(brand, request);
        return brand;
    }

    public void updateBrand(Brand brand, BrandRequest request) {
        String name = valueOrDefault(request.brandName(), request.name());
        brand.setBrandCode(valueOrCurrent(request.brandCode(), brand.getBrandCode()));
        brand.setName(valueOrCurrent(name, brand.getName()));
        brand.setSlug(valueOrDefault(request.slug(), slug(brand.getName())));
        brand.setDescription(request.description());
        brand.setLogoUrl(request.logoUrl());
        brand.setApprovalStatus(valueOrDefault(request.approvalStatus(), brand.getApprovalStatus()));
        brand.setStatus(valueOrDefault(request.status(), brand.getStatus()));
    }

    public BrandResponse toResponse(Brand brand) {
        return new BrandResponse(brand.getId(), brand.getBrandCode(), brand.getName(), brand.getName(), brand.getSlug(),
                brand.getDescription(), brand.getLogoUrl(), brand.getApprovalStatus(), brand.getStatus(),
                brand.getCreatedAt(), brand.getUpdatedAt());
    }

    public Unit toUnit(UnitRequest request) {
        Unit unit = new Unit();
        updateUnit(unit, request);
        return unit;
    }

    public void updateUnit(Unit unit, UnitRequest request) {
        String name = valueOrDefault(request.unitName(), request.name());
        unit.setUnitCode(valueOrCurrent(request.unitCode(), unit.getUnitCode()));
        unit.setName(valueOrCurrent(name, unit.getName()));
        unit.setShortName(request.shortName());
        unit.setDescription(request.description());
        unit.setStatus(valueOrDefault(request.status(), unit.getStatus()));
    }

    public UnitResponse toResponse(Unit unit) {
        return new UnitResponse(unit.getId(), unit.getUnitCode(), unit.getName(), unit.getName(), unit.getShortName(),
                unit.getDescription(), unit.getStatus(), unit.getCreatedAt(), unit.getUpdatedAt());
    }

    public ProductAttribute toProductAttribute(ProductAttributeRequest request) {
        ProductAttribute attribute = new ProductAttribute();
        updateProductAttribute(attribute, request);
        return attribute;
    }

    public void updateProductAttribute(ProductAttribute attribute, ProductAttributeRequest request) {
        String name = valueOrDefault(request.attributeName(), request.name());
        attribute.setAttributeCode(valueOrCurrent(request.attributeCode(), attribute.getAttributeCode()));
        attribute.setName(valueOrCurrent(name, attribute.getName()));
        attribute.setInputType(valueOrDefault(request.inputType(), attribute.getInputType()));
        attribute.setDescription(request.description());
        attribute.setStatus(valueOrDefault(request.status(), attribute.getStatus()));
    }

    public ProductAttributeResponse toResponse(ProductAttribute attribute) {
        return new ProductAttributeResponse(attribute.getId(), attribute.getAttributeCode(), attribute.getName(),
                attribute.getName(), attribute.getInputType(), attribute.getDescription(), attribute.getStatus(),
                attribute.getCreatedAt(), attribute.getUpdatedAt());
    }

    public ProductAttributeValue toProductAttributeValue(ProductAttributeValueRequest request, ProductAttribute attribute) {
        ProductAttributeValue value = new ProductAttributeValue();
        updateProductAttributeValue(value, request, attribute);
        return value;
    }

    public void updateProductAttributeValue(ProductAttributeValue value, ProductAttributeValueRequest request, ProductAttribute attribute) {
        value.setAttributeValueCode(valueOrCurrent(request.attributeValueCode(), value.getAttributeValueCode()));
        value.setAttribute(attribute);
        value.setValue(valueOrCurrent(request.value(), value.getValue()));
        value.setSortOrder(request.sortOrder());
        value.setStatus(valueOrDefault(request.status(), value.getStatus()));
    }

    public ProductAttributeValueResponse toResponse(ProductAttributeValue value) {
        ProductAttribute attribute = value.getAttribute();
        return new ProductAttributeValueResponse(value.getId(), value.getAttributeValueCode(),
                attribute == null ? null : attribute.getId(), attribute == null ? null : attribute.getName(),
                value.getValue(), value.getSortOrder(), value.getStatus(), value.getCreatedAt(), value.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }

    private String slug(String value) {
        if (value == null) {
            return null;
        }
        return value.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
    }
}
