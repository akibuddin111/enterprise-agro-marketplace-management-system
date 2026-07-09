package com.krishisheba.product.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.krishisheba.catalog.entity.Brand;
import com.krishisheba.catalog.entity.Category;
import com.krishisheba.catalog.entity.Subcategory;
import com.krishisheba.catalog.entity.Unit;
import com.krishisheba.common.audit.AuditableEntity;
import com.krishisheba.vendor.entity.Vendor;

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
@Table(name = "products")
public class Product extends AuditableEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "product_code", nullable = false, unique = true, length = 80)
    private String productCode;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "vendor_id")
    private Vendor vendor;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "category_id")
    private Category category;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "subcategory_id")
    private Subcategory subcategory;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "brand_id")
    private Brand brand;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "unit_id")
    private Unit unit;
    @Column(nullable = false, length = 180)
    private String name;
    @Column(length = 180)
    private String slug;
    @Column(name = "short_description", length = 500)
    private String shortDescription;
    @Column(name = "full_description", columnDefinition = "text")
    private String fullDescription;
    @Column(length = 120)
    private String sku;
    @Column(length = 120)
    private String barcode;
    @Column(name = "country_of_origin", length = 120)
    private String countryOfOrigin;
    @Column(name = "min_order_quantity")
    private BigDecimal minOrderQuantity;
    @Column(name = "max_order_quantity")
    private BigDecimal maxOrderQuantity;
    @Column(name = "tax_rate")
    private BigDecimal taxRate;
    @Column(name = "approval_status", nullable = false, length = 40)
    private String approvalStatus = "PENDING";
    @Column(name = "workflow_status", nullable = false, length = 40)
    private String workflowStatus = "READY_FOR_REVIEW";
    @Column(name = "publish_status", length = 40)
    private String publishStatus = "DRAFT";
    @Column(name = "lifecycle_status", nullable = false, length = 40)
    private String lifecycleStatus = "ACTIVE";
    @Column(nullable = false, length = 40)
    private String status = "ACTIVE";
    @Column(name = "approved_at")
    private LocalDateTime approvedAt;
    @Column(name = "approved_by")
    private Long approvedBy;

    public Long getId() { return id; }
    public String getProductCode() { return productCode; }
    public void setProductCode(String productCode) { this.productCode = productCode; }
    public Vendor getVendor() { return vendor; }
    public void setVendor(Vendor vendor) { this.vendor = vendor; }
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
    public Subcategory getSubcategory() { return subcategory; }
    public void setSubcategory(Subcategory subcategory) { this.subcategory = subcategory; }
    public Brand getBrand() { return brand; }
    public void setBrand(Brand brand) { this.brand = brand; }
    public Unit getUnit() { return unit; }
    public void setUnit(Unit unit) { this.unit = unit; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public String getFullDescription() { return fullDescription; }
    public void setFullDescription(String fullDescription) { this.fullDescription = fullDescription; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public String getBarcode() { return barcode; }
    public void setBarcode(String barcode) { this.barcode = barcode; }
    public String getCountryOfOrigin() { return countryOfOrigin; }
    public void setCountryOfOrigin(String countryOfOrigin) { this.countryOfOrigin = countryOfOrigin; }
    public BigDecimal getMinOrderQuantity() { return minOrderQuantity; }
    public void setMinOrderQuantity(BigDecimal minOrderQuantity) { this.minOrderQuantity = minOrderQuantity; }
    public BigDecimal getMaxOrderQuantity() { return maxOrderQuantity; }
    public void setMaxOrderQuantity(BigDecimal maxOrderQuantity) { this.maxOrderQuantity = maxOrderQuantity; }
    public BigDecimal getTaxRate() { return taxRate; }
    public void setTaxRate(BigDecimal taxRate) { this.taxRate = taxRate; }
    public String getApprovalStatus() { return approvalStatus; }
    public void setApprovalStatus(String approvalStatus) { this.approvalStatus = approvalStatus; }
    public String getWorkflowStatus() { return workflowStatus; }
    public void setWorkflowStatus(String workflowStatus) { this.workflowStatus = workflowStatus; }
    public String getPublishStatus() { return publishStatus; }
    public void setPublishStatus(String publishStatus) { this.publishStatus = publishStatus; }
    public String getLifecycleStatus() { return lifecycleStatus; }
    public void setLifecycleStatus(String lifecycleStatus) { this.lifecycleStatus = lifecycleStatus; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getApprovedAt() { return approvedAt; }
    public void setApprovedAt(LocalDateTime approvedAt) { this.approvedAt = approvedAt; }
    public Long getApprovedBy() { return approvedBy; }
    public void setApprovedBy(Long approvedBy) { this.approvedBy = approvedBy; }
}
