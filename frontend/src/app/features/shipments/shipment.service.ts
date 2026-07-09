import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ShipmentRecord } from './shipment.model';

const MOCK_SHIPMENTS: ShipmentRecord[] = [
  {
    id: 1,
    shipmentCode: 'SHP-001',
    orderId: 1,
    orderCode: 'ORD-001',
    vendorId: 1,
    vendorName: 'Delta Seeds & Inputs',
    warehouseId: 1,
    warehouseName: 'Dhaka Central Warehouse',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    shippingAddressLabel: 'Bogura Main Depot',
    shipmentStatus: 'IN_TRANSIT',
    courierName: 'Sundarban Logistics',
    trackingNumber: 'SB-TRK-22091',
    dispatchDate: '2026-04-23',
    estimatedDeliveryDate: '2026-04-26',
    notes: 'Dispatch approved after reserve release confirmation.',
    items: [
      { id: 1, orderItemId: 1, productVariantId: 1, productVariantName: 'Hybrid Rice Seed 25KG', quantity: 80 },
      { id: 2, orderItemId: 2, productVariantId: 3, productVariantName: 'Starter Fertilizer 10KG', quantity: 20 }
    ],
    trackingHistory: [
      {
        id: 1,
        oldStatus: 'PENDING',
        newStatus: 'PICKED',
        remarks: 'Warehouse picklist completed.',
        changedBy: 'Warehouse Admin',
        changedAt: '2026-04-23T09:00:00Z'
      },
      {
        id: 2,
        oldStatus: 'PICKED',
        newStatus: 'DISPATCHED',
        remarks: 'Vehicle sealed and handed to courier.',
        changedBy: 'Logistics Admin',
        changedAt: '2026-04-23T13:15:00Z'
      },
      {
        id: 3,
        oldStatus: 'DISPATCHED',
        newStatus: 'IN_TRANSIT',
        remarks: 'Courier scanned shipment at Sirajganj hub.',
        changedBy: 'Courier Sync',
        changedAt: '2026-04-24T07:20:00Z'
      }
    ],
    createdAt: '2026-04-22T11:00:00Z',
    updatedAt: '2026-04-24T07:20:00Z'
  },
  {
    id: 2,
    shipmentCode: 'SHP-002',
    orderId: 2,
    orderCode: 'ORD-002',
    vendorId: 2,
    vendorName: 'GreenField Crop Care',
    warehouseId: 2,
    warehouseName: 'Bogura Regional Depot',
    companyId: 2,
    companyName: 'Delta Input Supply Ltd.',
    shippingAddressLabel: 'Dhaka Procurement Office',
    shipmentStatus: 'PENDING',
    courierName: 'Internal Fleet',
    trackingNumber: 'FLT-00088',
    estimatedDeliveryDate: '2026-04-27',
    notes: 'Waiting payment verification before dispatch release.',
    items: [{ id: 3, orderItemId: 3, productVariantId: 2, productVariantName: 'Granular Urea 50KG', quantity: 30 }],
    trackingHistory: [
      {
        id: 4,
        newStatus: 'PENDING',
        remarks: 'Shipment created from approved order.',
        changedBy: 'Order Ops',
        changedAt: '2026-04-24T09:10:00Z'
      }
    ],
    createdAt: '2026-04-24T09:10:00Z',
    updatedAt: '2026-04-24T09:10:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {
  constructor(private apiClient: ApiClientService) {}

  getShipments(): Observable<ShipmentRecord[]> {
    return this.apiClient
      .get<ApiResponse<ShipmentRecord[]>>('shipments')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_SHIPMENTS))
      );
  }

  getShipmentById(id: number): Observable<ShipmentRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<ShipmentRecord>>(`shipments/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_SHIPMENTS.find((item) => item.id === id)))
      );
  }

  createShipment(payload: ShipmentRecord): Observable<ShipmentRecord> {
    return this.apiClient
      .post<ApiResponse<ShipmentRecord>>('shipments', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateShipment(id: number, payload: ShipmentRecord): Observable<ShipmentRecord> {
    return this.apiClient
      .put<ApiResponse<ShipmentRecord>>(`shipments/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }

  deleteShipment(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`shipments/${id}`)
      .pipe(map(() => undefined));
  }
}
