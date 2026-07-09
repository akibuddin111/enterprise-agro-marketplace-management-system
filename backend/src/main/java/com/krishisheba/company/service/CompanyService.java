package com.krishisheba.company.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.krishisheba.company.dao.CompanyDao;
import com.krishisheba.company.dto.CompanyRequest;
import com.krishisheba.company.dto.CompanyResponse;
import com.krishisheba.company.entity.Company;
import com.krishisheba.company.mapper.CompanyMapper;

@Service
public class CompanyService {

    private final CompanyDao dao;
    private final CompanyMapper mapper;

    public CompanyService(CompanyDao dao, CompanyMapper mapper) {
        this.dao = dao;
        this.mapper = mapper;
    }

    public List<CompanyResponse> getAll() {
        return dao.findAll().stream().map(mapper::toResponse).toList();
    }

    public CompanyResponse getById(Long id) {
        return mapper.toResponse(dao.findById(id));
    }

    public CompanyResponse create(CompanyRequest request) {
        return mapper.toResponse(dao.save(mapper.toEntity(request)));
    }

    public CompanyResponse update(Long id, CompanyRequest request) {
        Company company = dao.findById(id);
        mapper.update(company, request);
        return mapper.toResponse(dao.update(company));
    }

    public void delete(Long id) {
        dao.delete(dao.findById(id));
    }
}
