package com.krishisheba.common.web;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.context.request.WebRequest;

import com.krishisheba.common.response.ApiResponse;

public abstract class ModuleJsonRecordController<T extends ModuleJsonRecordService<?>> {

    private final T service;
    private final String recordType;
    private final String label;

    protected ModuleJsonRecordController(T service, String recordType, String label) {
        this.service = service;
        this.recordType = recordType;
        this.label = label;
    }

    @GetMapping
    public ApiResponse<List<Map<String, Object>>> getAll(WebRequest request) {
        Map<String, String> params = request.getParameterMap().entrySet().stream()
                .collect(Collectors.toMap(Map.Entry::getKey, entry -> entry.getValue()[0]));
        return ApiResponse.success(label + " fetched successfully", service.getAll(recordType, params));
    }

    @GetMapping("/{id}")
    public ApiResponse<Map<String, Object>> getById(@PathVariable Long id) {
        return ApiResponse.success(label + " fetched successfully", service.getById(recordType, id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Map<String, Object>> create(@RequestBody RecordRequest payload) {
        return ApiResponse.success(label + " created successfully", service.create(recordType, payload));
    }

    @PutMapping("/{id}")
    public ApiResponse<Map<String, Object>> update(@PathVariable Long id, @RequestBody RecordRequest payload) {
        return ApiResponse.success(label + " updated successfully", service.update(recordType, id, payload));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.delete(recordType, id);
        return ApiResponse.success(label + " deleted successfully");
    }
}
