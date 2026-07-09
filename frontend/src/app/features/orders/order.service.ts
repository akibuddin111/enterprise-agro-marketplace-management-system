import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { OrderRecord } from './order.model';

const MOCK_ORDERS: OrderRecord[] = [
  {
    id: 1,
    orderCode: 'ORD-001',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    quotationId: 1,
    quotationCode: 'QT-001',
    approvalStatus: 'UNDER_REVIEW',
    lifecycleStatus: 'PENDING',
    financialStatus: 'PARTIALLY_PAID',
    shipmentStatus: 'IN_TRANSIT',
    orderDate: '2026-04-22',
    createdAt: '2026-04-22T09:00:00Z',
    updatedAt: '2026-04-22T11:00:00Z'
  },
  {
    id: 2,
    orderCode: 'ORD-002',
    companyId: 2,
    companyName: 'Delta Input Supply Ltd.',
    quotationId: 2,
    quotationCode: 'QT-002',
    approvalStatus: 'APPROVED',
    lifecycleStatus: 'CONFIRMED',
    financialStatus: 'PAID',
    shipmentStatus: 'PENDING',
    orderDate: '2026-04-21',
    createdAt: '2026-04-21T13:30:00Z',
    updatedAt: '2026-04-22T08:15:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(private apiClient: ApiClientService) {}

  getOrders(): Observable<OrderRecord[]> {
    return this.apiClient
      .get<ApiResponse<OrderRecord[]>>('orders')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_ORDERS))
      );
  }

  getOrderById(id: number): Observable<OrderRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<OrderRecord>>(`orders/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_ORDERS.find((item) => item.id === id)))
      );
  }

  createOrder(payload: OrderRecord): Observable<OrderRecord> {
    return this.apiClient
      .post<ApiResponse<OrderRecord>>('orders', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateOrder(id: number, payload: OrderRecord): Observable<OrderRecord> {
    return this.apiClient
      .put<ApiResponse<OrderRecord>>(`orders/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }

  deleteOrder(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`orders/${id}`)
      .pipe(map(() => undefined));
  }
}
