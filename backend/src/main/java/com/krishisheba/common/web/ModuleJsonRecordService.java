package com.krishisheba.common.web;

import java.util.List;
import java.util.Map;
import java.util.function.Supplier;

import com.krishisheba.common.persistence.JsonRecordDao;
import com.krishisheba.common.persistence.JsonRecordEntity;

public abstract class ModuleJsonRecordService<T extends JsonRecordEntity> {

    private final JsonRecordDao<T> dao;
    private final JsonRecordMapper mapper;
    private final Supplier<T> entitySupplier;

    protected ModuleJsonRecordService(JsonRecordDao<T> dao, JsonRecordMapper mapper, Supplier<T> entitySupplier) {
        this.dao = dao;
        this.mapper = mapper;
        this.entitySupplier = entitySupplier;
    }

    public List<Map<String, Object>> getAll(String recordType, Map<String, String> filters) {
        return dao.findAllByType(recordType).stream()
                .map(mapper::toResponse)
                .filter(item -> matchesFilters(item, filters))
                .toList();
    }

    public Map<String, Object> getById(String recordType, Long id) {
        return mapper.toResponse(dao.findByIdAndType(id, recordType));
    }

    public Map<String, Object> create(String recordType, Map<String, Object> payload) {
        T entity = entitySupplier.get();
        entity.setRecordType(recordType);
        applyDefaults(recordType, payload);
        mapper.apply(entity, payload);
        return mapper.toResponse(dao.save(entity));
    }

    public Map<String, Object> update(String recordType, Long id, Map<String, Object> payload) {
        T entity = dao.findByIdAndType(id, recordType);
        mapper.merge(entity, payload);
        return mapper.toResponse(dao.update(entity));
    }

    public void delete(String recordType, Long id) {
        dao.delete(dao.findByIdAndType(id, recordType).getId());
    }

    protected void applyDefaults(String recordType, Map<String, Object> payload) {
    }

    protected boolean matchesFilters(Map<String, Object> item, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) {
            return true;
        }
        return filters.entrySet().stream().allMatch(entry -> matchesFilter(item, entry.getKey(), entry.getValue()));
    }

    private boolean matchesFilter(Map<String, Object> item, String key, String value) {
        if (value == null || value.isBlank()) {
            return true;
        }
        Object current = item.get(key);
        if ("search".equals(key) || "keyword".equals(key)) {
            String needle = value.toLowerCase();
            return item.values().stream().filter(v -> v != null).map(Object::toString).map(String::toLowerCase).anyMatch(v -> v.contains(needle));
        }
        return current != null && value.equalsIgnoreCase(String.valueOf(current));
    }
}
