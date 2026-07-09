package com.krishisheba.catalog.entity;

import com.krishisheba.common.audit.AuditableEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "product_attribute_values")
public class ProductAttributeValue extends AuditableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "attribute_value_code", nullable = false, unique = true, length = 80)
    private String attributeValueCode;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "attribute_id")
    private ProductAttribute attribute;

    @Column(nullable = false, length = 160)
    private String value;

    @Column(name = "sort_order")
    private Integer sortOrder;

    @Column(nullable = false, length = 40)
    private String status = "ACTIVE";

    public Long getId() {
        return id;
    }

    public String getAttributeValueCode() {
        return attributeValueCode;
    }

    public void setAttributeValueCode(String attributeValueCode) {
        this.attributeValueCode = attributeValueCode;
    }

    public ProductAttribute getAttribute() {
        return attribute;
    }

    public void setAttribute(ProductAttribute attribute) {
        this.attribute = attribute;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public Integer getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(Integer sortOrder) {
        this.sortOrder = sortOrder;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
