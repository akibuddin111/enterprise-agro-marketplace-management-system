import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiClientService } from '../../core/services/api-client.service';

@Injectable({
  providedIn: 'root'
})
export class InvoiceStatusService {
  private readonly basePath = 'invoices';

  constructor(private apiClient: ApiClientService) {}

  /**
   * Mark an invoice as SENT (DRAFT → SENT transition)
   */
  markAsSent(invoiceId: number): Observable<any> {
    return this.apiClient.post(`${this.basePath}/${invoiceId}/send`, {});
  }

  /**
   * Record a payment for an invoice
   * Can be partial payment or full payment
   */
  recordPayment(invoiceId: number, paymentData: {
    amount: number;
    paymentMethod: string;
    transactionId?: string;
    notes?: string;
  }): Observable<any> {
    return this.apiClient.post(`${this.basePath}/${invoiceId}/payments`, paymentData);
  }

  /**
   * Cancel an invoice (DRAFT or SENT → CANCELLED)
   */
  cancelInvoice(invoiceId: number, reason?: string): Observable<any> {
    return this.apiClient.post(`${this.basePath}/${invoiceId}/cancel`, { reason });
  }

  /**
   * Void a paid invoice (PAID → VOID)
   */
  voidInvoice(invoiceId: number, reason?: string): Observable<any> {
    return this.apiClient.post(`${this.basePath}/${invoiceId}/void`, { reason });
  }

  /**
   * Mark overdue invoices (automated operation)
   */
  markOverdue(invoiceId: number): Observable<any> {
    return this.apiClient.post(`${this.basePath}/${invoiceId}/mark-overdue`, {});
  }

  /**
   * Get payment history for an invoice
   */
  getPaymentHistory(invoiceId: number): Observable<any[]> {
    return this.apiClient.get<any[]>(`${this.basePath}/${invoiceId}/payments`);
  }

  /**
   * Get invoice status summary
   */
  getStatusSummary(invoiceId: number): Observable<any> {
    return this.apiClient.get(`${this.basePath}/${invoiceId}/summary`);
  }
}
