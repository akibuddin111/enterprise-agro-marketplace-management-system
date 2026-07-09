import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import {
  OrderDetailsResponse,
  OrderResponse,
  OrderStatusHistoryItem
} from './workflow.model';

/**
 * Order Workflow Service
 * Connects to the new Phase 1-4 backend workflow endpoints
 */
@Injectable({
  providedIn: 'root'
})
export class OrderWorkflowService {
  private readonly basePath = 'order-workflow';

  constructor(private apiClient: ApiClientService) {}

  /**
   * Get comprehensive order details
   * GET /api/order-workflow/details/{orderId}
   */
  getOrderDetails(orderId: number): Observable<OrderDetailsResponse> {
    return this.apiClient
      .get<ApiResponse<OrderDetailsResponse>>(`${this.basePath}/details/${orderId}`)
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.error('Error fetching order details:', error);
          throw error;
        })
      );
  }

  /**
   * Get order status history
   * GET /api/order-workflow/status-history/{orderId}
   */
  getOrderStatusHistory(orderId: number): Observable<OrderStatusHistoryItem[]> {
    return this.apiClient
      .get<ApiResponse<OrderStatusHistoryItem[]>>(`${this.basePath}/status-history/${orderId}`)
      .pipe(
        map((response) => response.data || []),
        catchError((error) => {
          console.error('Error fetching order status history:', error);
          throw error;
        })
      );
  }

  /**
   * Validate cart before checkout
   * GET /api/order-workflow/validate-cart/{cartId}
   */
  validateCart(cartId: number): Observable<any> {
    return this.apiClient
      .get<ApiResponse<any>>(`${this.basePath}/validate-cart/${cartId}`)
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.error('Error validating cart:', error);
          throw error;
        })
      );
  }

  /**
   * Checkout cart to create order
   * POST /api/order-workflow/checkout/{cartId}
   */
  checkoutCart(cartId: number, request: CheckoutRequest): Observable<any> {
    return this.apiClient
      .post<ApiResponse<any>>(`${this.basePath}/checkout/${cartId}`, request)
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.error('Error during checkout:', error);
          throw error;
        })
      );
  }

  /**
   * Confirm order
   * POST /api/order-workflow/confirm/{orderId}
   */
  confirmOrder(orderId: number): Observable<OrderResponse> {
    return this.apiClient
      .post<ApiResponse<OrderResponse>>(`${this.basePath}/confirm/${orderId}`, {})
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.error('Error confirming order:', error);
          throw error;
        })
      );
  }

  /**
   * Cancel order
   * POST /api/order-workflow/cancel/{orderId}
   */
  cancelOrder(orderId: number, request: CancellationRequest): Observable<OrderResponse> {
    return this.apiClient
      .post<ApiResponse<OrderResponse>>(`${this.basePath}/cancel/${orderId}`, request)
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.error('Error cancelling order:', error);
          throw error;
        })
      );
  }

  /**
   * Get order status (basic)
   * GET /api/order-workflow/status/{orderId}
   */
  getOrderStatus(orderId: number): Observable<OrderResponse> {
    return this.apiClient
      .get<ApiResponse<OrderResponse>>(`${this.basePath}/status/${orderId}`)
      .pipe(
        map((response) => response.data),
        catchError((error) => {
          console.error('Error fetching order status:', error);
          throw error;
        })
      );
  }
}

// Request DTOs
export interface CheckoutRequest {
  shippingAddressId: number;
  warehouseId: number;
  notes?: string;
  requestedDeliveryDate?: string;
  customerReference?: string;
}

export interface CancellationRequest {
  reason: string;
  reasonCode?: string;
  initiatedBy?: string;
}
