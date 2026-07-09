package com.krishisheba.common.web;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.krishisheba.common.persistence.JsonRecordEntity;

@Component
public class JsonRecordMapper {

    private static final TypeReference<LinkedHashMap<String, Object>> MAP_TYPE = new TypeReference<>() {
    };

    private final ObjectMapper objectMapper;

    public JsonRecordMapper(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public Map<String, Object> toResponse(JsonRecordEntity entity) {
        LinkedHashMap<String, Object> response = read(entity.getDataJson());
        response.put("id", entity.getId());
        response.put("recordType", entity.getRecordType());
        response.put("createdAt", entity.getCreatedAt());
        response.put("updatedAt", entity.getUpdatedAt());
        return response;
    }

    public void apply(JsonRecordEntity entity, Map<String, Object> payload) {
        LinkedHashMap<String, Object> copy = new LinkedHashMap<>(payload);
        copy.remove("id");
        copy.remove("recordType");
        copy.remove("createdAt");
        copy.remove("updatedAt");
        entity.setDataJson(write(copy));
    }

    public Map<String, Object> merge(JsonRecordEntity entity, Map<String, Object> payload) {
        LinkedHashMap<String, Object> merged = read(entity.getDataJson());
        payload.forEach((key, value) -> {
            if (!"id".equals(key) && !"recordType".equals(key) && !"createdAt".equals(key) && !"updatedAt".equals(key)) {
                merged.put(key, value);
            }
        });
        entity.setDataJson(write(merged));
        return merged;
    }

    public String write(Map<String, Object> value) {
        try {
            return objectMapper.writeValueAsString(value);
        } catch (JsonProcessingException exception) {
            throw new IllegalArgumentException("Unable to serialize record", exception);
        }
    }

    public LinkedHashMap<String, Object> read(String json) {
        try {
            return objectMapper.readValue(json, MAP_TYPE);
        } catch (JsonProcessingException exception) {
            throw new IllegalArgumentException("Unable to read record", exception);
        }
    }
}
