import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';

@Injectable({
  providedIn: 'root'
})
export class InvoiceGenerationService {
  private readonly basePath = 'invoices';

  constructor(private apiClient: ApiClientService) {}

  /**
   * Generate invoice from order
   */
  generateFromOrder(orderId: number): Observable<any> {
    return this.apiClient.post(`${this.basePath}/order/${orderId}/generate`, {});
  }

  /**
   * Check if order has invoice
   */
  hasInvoice(orderId: number): Observable<boolean> {
    return this.apiClient.get<ApiResponse<boolean>>(`${this.basePath}/order/${orderId}/exists`).pipe(
      map(response => response.data)
    );
  }

  /**
   * Get invoice by order
   */
  getInvoiceByOrder(orderId: number): Observable<any> {
    return this.apiClient.get(`${this.basePath}/order/${orderId}`);
  }
}
