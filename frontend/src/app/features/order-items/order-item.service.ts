import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { OrderItemRecord } from './order-item.model';

const MOCK_ORDER_ITEMS: OrderItemRecord[] = [
  {
    id: 1,
    orderId: 1,
    variantId: 1,
    variantCode: 'VAR-001',
    quantity: 10,
    unitPrice: 4400,
    totalPrice: 44000,
    createdAt: '2026-04-22T09:30:00Z',
    updatedAt: '2026-04-22T10:00:00Z'
  },
  {
    id: 2,
    orderId: 1,
    variantId: 2,
    variantCode: 'VAR-002',
    quantity: 20,
    unitPrice: 1750,
    totalPrice: 35000,
    createdAt: '2026-04-22T09:45:00Z',
    updatedAt: '2026-04-22T10:05:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class OrderItemService {
  constructor(private apiClient: ApiClientService) {}

  getOrderItems(orderId?: number): Observable<OrderItemRecord[]> {
    return this.apiClient
      .get<ApiResponse<OrderItemRecord[]>>('order-items', orderId ? { orderId } : undefined)
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_ORDER_ITEMS.filter((item) => !orderId || item.orderId === orderId)))
      );
  }

  getOrderItemById(id: number): Observable<OrderItemRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<OrderItemRecord>>(`order-items/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_ORDER_ITEMS.find((item) => item.id === id)))
      );
  }

  createOrderItem(payload: OrderItemRecord): Observable<OrderItemRecord> {
    return this.apiClient
      .post<ApiResponse<OrderItemRecord>>('order-items', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateOrderItem(id: number, payload: OrderItemRecord): Observable<OrderItemRecord> {
    return this.apiClient
      .put<ApiResponse<OrderItemRecord>>(`order-items/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
