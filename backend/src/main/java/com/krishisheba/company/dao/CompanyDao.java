package com.krishisheba.company.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.krishisheba.common.exception.ResourceNotFoundException;
import com.krishisheba.company.entity.Company;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

@Repository
public class CompanyDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<Company> findAll() {
        return entityManager.createQuery("select c from Company c order by c.id desc", Company.class).getResultList();
    }

    public Company findById(Long id) {
        Company company = entityManager.find(Company.class, id);
        if (company == null) {
            throw new ResourceNotFoundException("Company not found with id " + id);
        }
        return company;
    }

    @Transactional
    public Company save(Company company) {
        entityManager.persist(company);
        return company;
    }

    @Transactional
    public Company update(Company company) {
        return entityManager.merge(company);
    }

    @Transactional
    public void delete(Company company) {
        entityManager.remove(entityManager.contains(company) ? company : entityManager.merge(company));
    }
}
