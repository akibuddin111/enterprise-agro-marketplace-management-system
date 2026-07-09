package com.krishisheba.shipment.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.krishisheba.common.response.ApiResponse;
import com.krishisheba.shipment.dto.ShipmentRequest;
import com.krishisheba.shipment.dto.ShipmentResponse;
import com.krishisheba.shipment.service.ShipmentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    private final ShipmentService service;

    public ShipmentController(ShipmentService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<ShipmentResponse>> getAll() {
        return ApiResponse.success("Shipment fetched successfully", service.getShipments());
    }

    @GetMapping("/{id}")
    public ApiResponse<ShipmentResponse> getById(@PathVariable Long id) {
        return ApiResponse.success("Shipment fetched successfully", service.getShipment(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ShipmentResponse> create(@Valid @RequestBody ShipmentRequest request) {
        return ApiResponse.success("Shipment created successfully", service.createShipment(request));
    }

    @PutMapping("/{id}")
    public ApiResponse<ShipmentResponse> update(@PathVariable Long id, @Valid @RequestBody ShipmentRequest request) {
        return ApiResponse.success("Shipment updated successfully", service.updateShipment(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        service.deleteShipment(id);
        return ApiResponse.success("Shipment deleted successfully");
    }
}
