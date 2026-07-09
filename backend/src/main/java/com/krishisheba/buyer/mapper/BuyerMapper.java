package com.krishisheba.buyer.mapper;

import org.springframework.stereotype.Component;

import com.krishisheba.buyer.dto.BuyerRequest;
import com.krishisheba.buyer.dto.BuyerResponse;
import com.krishisheba.buyer.entity.Buyer;

@Component
public class BuyerMapper {

    public Buyer toEntity(BuyerRequest request) {
        Buyer buyer = new Buyer();
        update(buyer, request);
        return buyer;
    }

    public void update(Buyer buyer, BuyerRequest request) {
        buyer.setBuyerCode(valueOrCurrent(request.buyerCode(), buyer.getBuyerCode()));
        buyer.setBuyerName(valueOrCurrent(request.buyerName(), buyer.getBuyerName()));
        buyer.setBuyerType(valueOrCurrent(request.buyerType(), buyer.getBuyerType()));
        buyer.setContactPerson(valueOrCurrent(request.contactPerson(), buyer.getContactPerson()));
        buyer.setPhone(valueOrCurrent(request.phone(), buyer.getPhone()));
        buyer.setEmail(request.email());
        buyer.setAddress(request.address());
        buyer.setDistrict(request.district());
        buyer.setDivision(request.division());
        buyer.setTradeLicenseNo(request.tradeLicenseNo());
        buyer.setTinNo(request.tinNo());
        buyer.setStatus(valueOrDefault(request.status(), buyer.getStatus()));
    }

    public BuyerResponse toResponse(Buyer buyer) {
        return new BuyerResponse(
                buyer.getId(),
                buyer.getBuyerCode(),
                buyer.getBuyerName(),
                buyer.getBuyerType(),
                buyer.getContactPerson(),
                buyer.getPhone(),
                buyer.getEmail(),
                buyer.getAddress(),
                buyer.getDistrict(),
                buyer.getDivision(),
                buyer.getTradeLicenseNo(),
                buyer.getTinNo(),
                buyer.getStatus(),
                buyer.getCreatedAt(),
                buyer.getUpdatedAt());
    }

    private String valueOrCurrent(String value, String current) {
        return value == null || value.isBlank() ? current : value;
    }

    private String valueOrDefault(String value, String defaultValue) {
        return value == null || value.isBlank() ? defaultValue : value;
    }
}
