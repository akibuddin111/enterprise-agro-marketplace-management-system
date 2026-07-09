package com.krishisheba.catalog.entity;

import com.krishisheba.common.persistence.JsonRecordEntity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "catalog_records")
public class CatalogRecord extends JsonRecordEntity {
}
