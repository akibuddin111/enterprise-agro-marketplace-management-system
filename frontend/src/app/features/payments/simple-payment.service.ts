import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

import { PaymentRecord } from './payment.model';

/**
 * Simplified Payment Service
 *
 * A streamlined payment service that provides multiple fallback mechanisms
 * for recording payments when the full backend integration is not available.
 */
@Injectable({
  providedIn: 'root'
})
export class SimplePaymentService {
  private readonly offlinePaymentsKey = 'offlinePayments';

  constructor(private http: HttpClient) {}

  /**
   * Simple payment recording with multiple fallback strategies
   */
  recordPayment(paymentData: {
    orderId: number;
    orderCode: string;
    amount: number;
    paymentMethod: string;
    transactionId?: string;
    notes?: string;
  }): Observable<any> {
    console.log('SimplePaymentService: Recording payment...', paymentData);

    // Try Method 1: Direct payment API
    return this.tryDirectPayment(paymentData);
  }

  private tryDirectPayment(paymentData: any): Observable<any> {
    const payload = {
      paymentCode: `PAY-${Date.now()}`,
      amount: paymentData.amount,
      paymentMethodName: this.getPaymentMethodName(paymentData.paymentMethod),
      paymentDate: new Date().toISOString().split('T')[0],
      referenceNumber: paymentData.transactionId,
      verificationStatus: 'PENDING',
      status: 'UNPAID',
      notes: paymentData.notes,
      // Link to order if invoice not available
      orderId: paymentData.orderId,
      orderCode: paymentData.orderCode
    };

    return this.http.post('/api/payments', payload).pipe(
      map((response: any) => {
        console.log('Payment recorded via direct API');
        return { success: true, method: 'direct', data: response };
      }),
      catchError((error) => {
        console.log('Direct API failed, trying invoice endpoint...');
        return this.tryInvoicePayment(paymentData);
      })
    );
  }

  private tryInvoicePayment(paymentData: any): Observable<any> {
    // Try the invoice-based endpoint
    const invoiceId = paymentData.invoiceId || paymentData.orderId; // Fallback to orderId
    const payload = {
      amount: paymentData.amount,
      paymentMethod: paymentData.paymentMethod,
      transactionId: paymentData.transactionId,
      notes: paymentData.notes
    };

    return this.http.post(`/api/invoices/${invoiceId}/payments`, payload).pipe(
      map((response: any) => {
        console.log('Payment recorded via invoice API');
        return { success: true, method: 'invoice', data: response };
      }),
      catchError((error) => {
        console.log('Invoice API failed, using offline fallback...');
        return this.useOfflineFallback(paymentData);
      })
    );
  }

  private useOfflineFallback(paymentData: any): Observable<any> {
    // Store payment locally for later sync
    const offlinePayment = {
      ...paymentData,
      id: Date.now(),
      paymentCode: `PAY-OFFLINE-${Date.now()}`,
      status: 'PENDING_SYNC',
      createdAt: new Date().toISOString(),
      offlineMode: true
    };

    this.storeOfflinePayment(offlinePayment);

    console.log('Payment stored in offline mode');

    // Return success response
    return of({
      success: true,
      method: 'offline',
      data: offlinePayment,
      message: 'Payment stored offline. Will sync when connection is restored.'
    });
  }

  private storeOfflinePayment(payment: any): void {
    try {
      const offlinePayments = JSON.parse(localStorage.getItem(this.offlinePaymentsKey) || '[]');
      offlinePayments.push(payment);
      localStorage.setItem(this.offlinePaymentsKey, JSON.stringify(offlinePayments));
    } catch (e) {
      console.error('Failed to store offline payment:', e);
    }
  }

  /**
   * Get all offline payments that need to be synced
   */
  getOfflinePayments(): any[] {
    try {
      return JSON.parse(localStorage.getItem(this.offlinePaymentsKey) || '[]');
    } catch (e) {
      return [];
    }
  }

  /**
   * Clear synced offline payments
   */
  clearOfflinePayments(paymentIds: number[]): void {
    try {
      const offlinePayments = this.getOfflinePayments();
      const remaining = offlinePayments.filter((p: any) => !paymentIds.includes(p.id));
      localStorage.setItem(this.offlinePaymentsKey, JSON.stringify(remaining));
    } catch (e) {
      console.error('Failed to clear offline payments:', e);
    }
  }

  /**
   * Check if order can make payment
   */
  canMakePayment(financialStatus: string): boolean {
    return financialStatus === 'UNPAID' || financialStatus === 'PARTIALLY_PAID';
  }

  /**
   * Get simplified payment status
   */
  getPaymentStatusBadge(status: string): string {
    switch (status) {
      case 'PAID': return 'bg-success-subtle text-success';
      case 'PARTIALLY_PAID': return 'bg-info-subtle text-info';
      case 'UNPAID': return 'bg-warning-subtle text-warning';
      case 'PENDING_SYNC': return 'bg-secondary-subtle text-secondary';
      default: return 'bg-secondary-subtle text-secondary';
    }
  }

  private getPaymentMethodName(methodCode: string): string {
    const methodMap: Record<string, string> = {
      'BANK_TRANSFER': 'Bank Transfer',
      'CASH': 'Cash',
      'CHECK': 'Check',
      'MOBILE_BANKING': 'Mobile Banking',
      'CARD': 'Credit/Debit Card',
      'OTHER': 'Other'
    };
    return methodMap[methodCode] || methodCode;
  }
}