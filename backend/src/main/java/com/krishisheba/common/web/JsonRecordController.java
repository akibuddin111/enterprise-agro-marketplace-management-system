package com.krishisheba.common.web;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;

import com.krishisheba.common.response.ApiResponse;

public abstract class JsonRecordController<T extends JsonRecordService<?>> {

    private final T service;
    private final String label;

    protected JsonRecordController(T service, String label) {
        this.service = service;
        this.label = label;
    }

    @GetMapping
    public ApiResponse<List<Map<String, Object>>> getAll(org.springframework.web.context.request.WebRequest request) {
        return ApiResponse.success(label + " fetched successfully", service.getAll(request.getParameterMap().entrySet().stream()
                .collect(java.util.stream.Collectors.toMap(Map.Entry::getKey, entry -> entry.getValue()[0]))));
    }

    @GetMapping("/{id}")
    public ApiResponse<Map<String, Object>> getById(@PathVariable Long id) {
        return ApiResponse.success(label + " fetched successfully", service.getById(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Map<String, Object>> create(@RequestBody RecordRequest payload) {
        return ApiResponse.success(label + " created successfully", service.create(payload));
    }

    @PutMapping("/{id}")
    public ApiResponse<Map<String, Object>> update(@PathVariable Long id, @RequestBody RecordRequest payload) {
        return ApiResponse.success(label + " updated successfully", service.update(id, payload));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ApiResponse.success(label + " deleted successfully");
    }
}
