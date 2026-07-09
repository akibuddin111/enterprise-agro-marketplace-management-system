package com.krishisheba.common.persistence;

import java.util.List;

import com.krishisheba.common.exception.ResourceNotFoundException;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;

public abstract class JsonRecordDao<T extends JsonRecordEntity> {

    @PersistenceContext
    private EntityManager entityManager;

    private final Class<T> entityClass;
    private final String entityName;

    protected JsonRecordDao(Class<T> entityClass) {
        this.entityClass = entityClass;
        this.entityName = entityClass.getSimpleName();
    }

    @Transactional
    public T save(T entity) {
        entityManager.persist(entity);
        return entity;
    }

    public List<T> findAll() {
        return entityManager.createQuery("select e from " + entityName + " e order by e.id desc", entityClass).getResultList();
    }

    public List<T> findAllByType(String recordType) {
        return entityManager.createQuery("select e from " + entityName + " e where e.recordType = :recordType order by e.id desc", entityClass)
                .setParameter("recordType", recordType)
                .getResultList();
    }

    public T findById(Long id) {
        T entity = entityManager.find(entityClass, id);
        if (entity == null) {
            throw new ResourceNotFoundException(entityName + " not found with id " + id);
        }
        return entity;
    }

    public T findByIdAndType(Long id, String recordType) {
        T entity = findById(id);
        if (!recordType.equals(entity.getRecordType())) {
            throw new ResourceNotFoundException(entityName + " not found with id " + id);
        }
        return entity;
    }

    @Transactional
    public T update(T entity) {
        return entityManager.merge(entity);
    }

    @Transactional
    public void delete(Long id) {
        T entity = findById(id);
        entityManager.remove(entity);
    }
}
