package com.krishisheba.product.entity;

import com.krishisheba.catalog.entity.ProductAttribute;
import com.krishisheba.catalog.entity.ProductAttributeValue;
import com.krishisheba.common.audit.AuditableEntity;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "product_variant_attributes")
public class ProductVariantAttribute extends AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "product_variant_id")
    private ProductVariant variant;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "attribute_id")
    private ProductAttribute attribute;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "attribute_value_id")
    private ProductAttributeValue attributeValue;
    public Long getId() { return id; }
    public ProductVariant getVariant() { return variant; }
    public void setVariant(ProductVariant variant) { this.variant = variant; }
    public ProductAttribute getAttribute() { return attribute; }
    public void setAttribute(ProductAttribute attribute) { this.attribute = attribute; }
    public ProductAttributeValue getAttributeValue() { return attributeValue; }
    public void setAttributeValue(ProductAttributeValue attributeValue) { this.attributeValue = attributeValue; }
}
