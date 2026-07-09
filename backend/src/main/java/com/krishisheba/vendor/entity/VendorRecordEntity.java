package com.krishisheba.vendor.entity;

import com.krishisheba.common.persistence.JsonRecordEntity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "vendor_records")
public class VendorRecordEntity extends JsonRecordEntity {
}
