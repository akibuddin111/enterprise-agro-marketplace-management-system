package com.krishisheba.buyer.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.krishisheba.buyer.dao.BuyerDao;
import com.krishisheba.buyer.dto.BuyerRequest;
import com.krishisheba.buyer.dto.BuyerResponse;
import com.krishisheba.buyer.entity.Buyer;
import com.krishisheba.buyer.mapper.BuyerMapper;

@Service
public class BuyerService {

    private final BuyerDao buyerDao;
    private final BuyerMapper mapper;

    public BuyerService(BuyerDao buyerDao, BuyerMapper mapper) {
        this.buyerDao = buyerDao;
        this.mapper = mapper;
    }

    public List<BuyerResponse> getAll(Map<String, String> filters) {
        return buyerDao.findAll().stream()
                .filter(buyer -> matches(buyer, filters))
                .map(mapper::toResponse)
                .toList();
    }

    public BuyerResponse getById(Long id) {
        return mapper.toResponse(buyerDao.findById(id));
    }

    public BuyerResponse create(BuyerRequest request) {
        Buyer buyer = mapper.toEntity(request);

        if (buyer.getBuyerCode() == null || buyer.getBuyerCode().isBlank()) {
            buyer.setBuyerCode(generateBuyerCode());
        } else {
            Buyer existingBuyer = buyerDao.findByBuyerCode(buyer.getBuyerCode());
            if (existingBuyer != null) {
                throw new IllegalArgumentException("Buyer code already exists: " + buyer.getBuyerCode());
            }
        }

        if (buyer.getEmail() != null && !buyer.getEmail().isBlank()) {
            Buyer existingBuyer = buyerDao.findByEmail(buyer.getEmail());
            if (existingBuyer != null) {
                throw new IllegalArgumentException("Email already exists: " + buyer.getEmail());
            }
        }

        if (buyer.getStatus() == null || buyer.getStatus().isBlank()) {
            buyer.setStatus("PENDING");
        }

        return mapper.toResponse(buyerDao.save(buyer));
    }

    public BuyerResponse update(Long id, BuyerRequest request) {
        Buyer buyer = buyerDao.findById(id);

        if (request.buyerCode() != null && !request.buyerCode().isBlank() && !request.buyerCode().equals(buyer.getBuyerCode())) {
            Buyer existingBuyer = buyerDao.findByBuyerCode(request.buyerCode());
            if (existingBuyer != null && !existingBuyer.getId().equals(id)) {
                throw new IllegalArgumentException("Buyer code already exists: " + request.buyerCode());
            }
        }

        if (request.email() != null && !request.email().isBlank() && !request.email().equals(buyer.getEmail())) {
            Buyer existingBuyer = buyerDao.findByEmail(request.email());
            if (existingBuyer != null && !existingBuyer.getId().equals(id)) {
                throw new IllegalArgumentException("Email already exists: " + request.email());
            }
        }

        mapper.update(buyer, request);
        buyerDao.update(buyer);
        return mapper.toResponse(buyer);
    }

    public void delete(Long id) {
        buyerDao.delete(buyerDao.findById(id));
    }

    public BuyerResponse activate(Long id) {
        Buyer buyer = buyerDao.findById(id);
        buyer.setStatus("ACTIVE");
        buyerDao.update(buyer);
        return mapper.toResponse(buyer);
    }

    public BuyerResponse inactive(Long id) {
        Buyer buyer = buyerDao.findById(id);
        buyer.setStatus("INACTIVE");
        buyerDao.update(buyer);
        return mapper.toResponse(buyer);
    }

    public BuyerResponse suspend(Long id) {
        Buyer buyer = buyerDao.findById(id);
        buyer.setStatus("SUSPENDED");
        buyerDao.update(buyer);
        return mapper.toResponse(buyer);
    }

    private String generateBuyerCode() {
        List<Buyer> allBuyers = buyerDao.findAll();
        long count = allBuyers.size();
        return String.format("BUY-%04d", count + 1);
    }

    private boolean matches(Buyer buyer, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) {
            return true;
        }
        return filters.entrySet().stream().allMatch(entry -> switch (entry.getKey()) {
            case "status" -> entry.getValue().equalsIgnoreCase(buyer.getStatus());
            case "buyerType" -> entry.getValue().equalsIgnoreCase(buyer.getBuyerType());
            case "division" -> entry.getValue().equalsIgnoreCase(buyer.getDivision());
            case "district" -> entry.getValue().equalsIgnoreCase(buyer.getDistrict());
            default -> true;
        });
    }
}
