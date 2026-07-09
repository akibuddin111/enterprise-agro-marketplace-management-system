import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { CartRecord } from './cart.model';

const MOCK_CARTS: CartRecord[] = [
  {
    id: 1,
    cartCode: 'CRT-001',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    userId: 101,
    userName: 'Procurement Officer',
    status: 'ACTIVE',
    createdAt: '2026-04-18T09:15:00Z',
    updatedAt: '2026-04-21T10:30:00Z'
  },
  {
    id: 2,
    cartCode: 'CRT-002',
    companyId: 2,
    companyName: 'Delta Input Supply Ltd.',
    userId: 102,
    userName: 'Channel Buyer',
    status: 'ACTIVE',
    createdAt: '2026-04-17T14:00:00Z',
    updatedAt: '2026-04-20T16:45:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class CartService {
  constructor(private apiClient: ApiClientService) {}

  getCarts(): Observable<CartRecord[]> {
    return this.apiClient
      .get<ApiResponse<CartRecord[]>>('carts')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_CARTS))
      );
  }

  getCartById(id: number): Observable<CartRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<CartRecord>>(`carts/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_CARTS.find((item) => item.id === id)))
      );
  }

  createCart(payload: CartRecord): Observable<CartRecord> {
    return this.apiClient
      .post<ApiResponse<CartRecord>>('carts', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateCart(id: number, payload: CartRecord): Observable<CartRecord> {
    return this.apiClient
      .put<ApiResponse<CartRecord>>(`carts/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
