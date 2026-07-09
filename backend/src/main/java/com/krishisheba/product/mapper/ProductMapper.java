package com.krishisheba.product.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.catalog.entity.Brand;
import com.krishisheba.catalog.entity.Category;
import com.krishisheba.catalog.entity.ProductAttribute;
import com.krishisheba.catalog.entity.ProductAttributeValue;
import com.krishisheba.catalog.entity.Subcategory;
import com.krishisheba.catalog.entity.Unit;
import com.krishisheba.product.dto.ProductMediaRequest;
import com.krishisheba.product.dto.ProductMediaResponse;
import com.krishisheba.product.dto.ProductRequest;
import com.krishisheba.product.dto.ProductResponse;
import com.krishisheba.product.dto.ProductVariantAttributeResponse;
import com.krishisheba.product.dto.ProductVariantRequest;
import com.krishisheba.product.dto.ProductVariantResponse;
import com.krishisheba.product.entity.Product;
import com.krishisheba.product.entity.ProductMedia;
import com.krishisheba.product.entity.ProductVariant;
import com.krishisheba.product.entity.ProductVariantAttribute;
import com.krishisheba.vendor.entity.Vendor;

@Component
public class ProductMapper {
    public Product toProduct(ProductRequest request, Vendor vendor, Category category, Subcategory subcategory, Brand brand, Unit unit) {
        Product product = new Product();
        updateProduct(product, request, vendor, category, subcategory, brand, unit);
        return product;
    }
    public void updateProduct(Product product, ProductRequest r, Vendor vendor, Category category, Subcategory subcategory, Brand brand, Unit unit) {
        product.setProductCode(valueOrCurrent(r.productCode(), product.getProductCode()));
        product.setVendor(vendor);
        product.setCategory(category);
        product.setSubcategory(subcategory);
        product.setBrand(brand);
        product.setUnit(unit);
        product.setName(valueOrCurrent(valueOrDefault(r.productName(), r.name()), product.getName()));
        product.setSlug(valueOrDefault(r.slug(), slug(product.getName())));
        product.setShortDescription(r.shortDescription());
        product.setFullDescription(r.description());
        product.setSku(r.sku());
        product.setBarcode(r.barcode());
        product.setCountryOfOrigin(r.countryOfOrigin());
        product.setApprovalStatus(valueOrDefault(r.approvalStatus(), product.getApprovalStatus()));
        product.setWorkflowStatus(valueOrDefault(r.workflowStatus(), product.getWorkflowStatus()));
        product.setPublishStatus(valueOrDefault(r.publishStatus(), product.getPublishStatus()));
        product.setLifecycleStatus(valueOrDefault(r.lifecycleStatus(), product.getLifecycleStatus()));
        product.setStatus(valueOrDefault(r.status(), product.getStatus()));
    }
    public ProductResponse toResponse(Product p) {
        return new ProductResponse(p.getId(), p.getProductCode(),
                p.getVendor() == null ? null : p.getVendor().getId(), p.getVendor() == null ? null : p.getVendor().getVendorName(),
                p.getCategory() == null ? null : p.getCategory().getId(), p.getCategory() == null ? null : p.getCategory().getName(),
                p.getSubcategory() == null ? null : p.getSubcategory().getId(), p.getSubcategory() == null ? null : p.getSubcategory().getName(),
                p.getBrand() == null ? null : p.getBrand().getId(), p.getBrand() == null ? null : p.getBrand().getName(),
                p.getUnit() == null ? null : p.getUnit().getId(), p.getUnit() == null ? null : p.getUnit().getName(),
                p.getName(), p.getName(), p.getShortDescription(), p.getFullDescription(), p.getWorkflowStatus(),
                p.getApprovalStatus(), p.getLifecycleStatus(), p.getStatus(), p.getCreatedAt(), p.getUpdatedAt());
    }
    public ProductVariant toVariant(ProductVariantRequest request, Product product) {
        ProductVariant variant = new ProductVariant();
        updateVariant(variant, request, product);
        return variant;
    }
    public void updateVariant(ProductVariant v, ProductVariantRequest r, Product product) {
        v.setVariantCode(valueOrCurrent(r.variantCode(), v.getVariantCode()));
        v.setProduct(product);
        v.setVariantName(valueOrDefault(r.variantName(), product == null ? null : product.getName()));
        v.setSku(r.sku());
        v.setBarcode(r.barcode());
        v.setUnitPrice(r.price() == null ? r.unitPrice() : r.price());
        v.setCostPrice(r.costPrice());
        v.setStockQuantity(r.stockQuantity());
        v.setApprovalStatus(valueOrDefault(r.approvalStatus(), v.getApprovalStatus()));
        v.setStatus(valueOrDefault(r.status(), v.getStatus()));
    }
    public ProductVariantResponse toResponse(ProductVariant v) {
        return new ProductVariantResponse(v.getId(), v.getVariantCode(), v.getProduct() == null ? null : v.getProduct().getId(),
                v.getProduct() == null ? null : v.getProduct().getName(), v.getSku(), v.getBarcode(), v.getUnitPrice(),
                v.getCostPrice(), v.getStockQuantity(), v.getApprovalStatus(), v.getStatus(), v.getCreatedAt(), v.getUpdatedAt());
    }
    public ProductMedia toMedia(ProductMediaRequest r, Product product, ProductVariant variant) {
        ProductMedia media = new ProductMedia();
        media.setProduct(product);
        media.setVariant(variant);
        media.setMediaType(r.mediaType());
        media.setFileUrl(valueOrDefault(r.mediaUrl(), r.fileUrl()));
        media.setPrimaryMedia(r.primaryMedia() == null ? false : r.primaryMedia());
        media.setSortOrder(r.sortOrder());
        media.setStatus(valueOrDefault(r.status(), media.getStatus()));
        return media;
    }
    public ProductMediaResponse toResponse(ProductMedia m) {
        return new ProductMediaResponse(m.getId(), m.getProduct() == null ? null : m.getProduct().getId(),
                m.getVariant() == null ? null : m.getVariant().getId(), m.getMediaType(), m.getFileUrl(), m.getFileUrl(),
                m.getPrimaryMedia(), m.getSortOrder(), m.getStatus(), m.getCreatedAt(), m.getUpdatedAt());
    }
    public ProductVariantAttribute toVariantAttribute(ProductVariant variant, ProductAttribute attribute, ProductAttributeValue attributeValue) {
        ProductVariantAttribute item = new ProductVariantAttribute();
        item.setVariant(variant);
        item.setAttribute(attribute);
        item.setAttributeValue(attributeValue);
        return item;
    }
    public ProductVariantAttributeResponse toResponse(ProductVariantAttribute a) {
        return new ProductVariantAttributeResponse(a.getId(), a.getVariant() == null ? null : a.getVariant().getId(),
                a.getVariant() == null ? null : a.getVariant().getVariantCode(),
                a.getAttribute() == null ? null : a.getAttribute().getId(), a.getAttribute() == null ? null : a.getAttribute().getName(),
                a.getAttributeValue() == null ? null : a.getAttributeValue().getId(), a.getAttributeValue() == null ? null : a.getAttributeValue().getValue(),
                a.getCreatedAt(), a.getUpdatedAt());
    }
    private String valueOrCurrent(String value, String current) { return value == null || value.isBlank() ? current : value; }
    private String valueOrDefault(String value, String defaultValue) { return value == null || value.isBlank() ? defaultValue : value; }
    private String slug(String value) { return value == null ? null : value.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", ""); }
}
