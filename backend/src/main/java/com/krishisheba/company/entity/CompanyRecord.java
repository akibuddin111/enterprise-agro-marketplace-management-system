package com.krishisheba.company.entity;

import com.krishisheba.common.persistence.JsonRecordEntity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "company_records")
public class CompanyRecord extends JsonRecordEntity {
}
