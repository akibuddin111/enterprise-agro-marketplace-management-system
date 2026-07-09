import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { CartItemRecord } from './cart-item.model';

const MOCK_CART_ITEMS: CartItemRecord[] = [
  {
    id: 1,
    cartId: 1,
    productId: 1,
    productName: 'Hybrid Rice Seed 25KG',
    variantId: 1,
    variantCode: 'VAR-001',
    quantity: 10,
    unitPrice: 4500,
    createdAt: '2026-04-18T10:00:00Z',
    updatedAt: '2026-04-21T09:30:00Z'
  },
  {
    id: 2,
    cartId: 1,
    productId: 2,
    productName: 'Granular Urea 50KG',
    variantId: 2,
    variantCode: 'VAR-002',
    quantity: 25,
    unitPrice: 1800,
    createdAt: '2026-04-18T10:15:00Z',
    updatedAt: '2026-04-21T09:45:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class CartItemService {
  constructor(private apiClient: ApiClientService) {}

  getCartItems(cartId?: number): Observable<CartItemRecord[]> {
    return this.apiClient
      .get<ApiResponse<CartItemRecord[]>>('cart-items', cartId ? { cartId } : undefined)
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_CART_ITEMS.filter((item) => !cartId || item.cartId === cartId)))
      );
  }

  getCartItemById(id: number): Observable<CartItemRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<CartItemRecord>>(`cart-items/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_CART_ITEMS.find((item) => item.id === id)))
      );
  }

  createCartItem(payload: CartItemRecord): Observable<CartItemRecord> {
    return this.apiClient
      .post<ApiResponse<CartItemRecord>>('cart-items', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateCartItem(id: number, payload: CartItemRecord): Observable<CartItemRecord> {
    return this.apiClient
      .put<ApiResponse<CartItemRecord>>(`cart-items/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }

  deleteCartItem(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`cart-items/${id}`)
      .pipe(
        map(() => undefined),
        catchError(() => of(undefined))
      );
  }
}
