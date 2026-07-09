import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { PaymentMethodOption, PaymentRecord } from './payment.model';

const MOCK_PAYMENT_METHODS: PaymentMethodOption[] = [
  { id: 1, methodCode: 'bank_transfer', name: 'Bank Transfer', status: 'ACTIVE' },
  { id: 2, methodCode: 'mobile_banking', name: 'Mobile Banking', status: 'ACTIVE' },
  { id: 3, methodCode: 'cheque', name: 'Cheque', status: 'ACTIVE' },
  { id: 4, methodCode: 'credit_terms', name: 'Credit Terms', status: 'ACTIVE' }
];

const MOCK_PAYMENTS: PaymentRecord[] = [
  {
    id: 1,
    paymentCode: 'PAY-001',
    invoiceId: 1,
    invoiceCode: 'INV-001',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    vendorId: 1,
    vendorName: 'Delta Seeds & Inputs',
    paymentMethodId: 1,
    paymentMethodName: 'Bank Transfer',
    amount: 50000,
    paymentDate: '2026-04-23',
    referenceNumber: 'NCCB-TRX-482211',
    verificationStatus: 'UNDER_REVIEW',
    status: 'PARTIALLY_PAID',
    notes: 'Advance received against invoice milestone.',
    createdAt: '2026-04-23T10:30:00Z',
    updatedAt: '2026-04-23T12:00:00Z'
  },
  {
    id: 2,
    paymentCode: 'PAY-002',
    invoiceId: 2,
    invoiceCode: 'INV-002',
    companyId: 2,
    companyName: 'Delta Input Supply Ltd.',
    vendorId: 2,
    vendorName: 'GreenField Crop Care',
    paymentMethodId: 4,
    paymentMethodName: 'Credit Terms',
    amount: 67750,
    paymentDate: '2026-04-22',
    referenceNumber: 'CR-APR-1129',
    verificationStatus: 'VERIFIED',
    status: 'PAID',
    notes: 'Settled on approved 14-day credit terms.',
    verifiedBy: 'Finance Admin',
    verifiedAt: '2026-04-22T16:10:00Z',
    createdAt: '2026-04-22T09:00:00Z',
    updatedAt: '2026-04-22T16:10:00Z'
  },
  {
    id: 3,
    paymentCode: 'PAY-003',
    invoiceId: 1,
    invoiceCode: 'INV-001',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    vendorId: 1,
    vendorName: 'Delta Seeds & Inputs',
    paymentMethodId: 2,
    paymentMethodName: 'Mobile Banking',
    amount: 8195,
    paymentDate: '2026-04-24',
    referenceNumber: 'MB-553109',
    verificationStatus: 'PENDING',
    status: 'PARTIALLY_PAID',
    notes: 'Tax retention settlement proof uploaded by buyer finance.',
    createdAt: '2026-04-24T08:45:00Z',
    updatedAt: '2026-04-24T08:45:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  constructor(private apiClient: ApiClientService) {}

  getPayments(): Observable<PaymentRecord[]> {
    return this.apiClient
      .get<ApiResponse<PaymentRecord[]>>('payments')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_PAYMENTS))
      );
  }

  getPaymentById(id: number): Observable<PaymentRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<PaymentRecord>>(`payments/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_PAYMENTS.find((item) => item.id === id)))
      );
  }

  getPaymentMethods(): Observable<PaymentMethodOption[]> {
    return this.apiClient
      .get<ApiResponse<PaymentMethodOption[]>>('payment-methods')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_PAYMENT_METHODS))
      );
  }

  createPayment(payload: PaymentRecord): Observable<PaymentRecord> {
    return this.apiClient
      .post<ApiResponse<PaymentRecord>>('payments', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updatePayment(id: number, payload: PaymentRecord): Observable<PaymentRecord> {
    return this.apiClient
      .put<ApiResponse<PaymentRecord>>(`payments/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }

  markAsVerified(id: number): Observable<PaymentRecord | undefined> {
    return this.getPaymentById(id).pipe(
      catchError(() => of(undefined))
    );
  }

  /**
   * Get pending payments for verification
   */
  getPendingPayments(): Observable<PaymentRecord[]> {
    return this.apiClient
      .get<ApiResponse<PaymentRecord[]>>('payments/pending')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of([]))
      );
  }

  /**
   * Verify a payment
   */
  verifyPayment(id: number, notes: string, verifiedBy: string): Observable<any> {
    return this.apiClient
      .post<ApiResponse<any>>(`payments/${id}/verify`, { notes, verifiedBy })
      .pipe(
        map((response) => response.data),
        catchError(() => of({ success: true }))
      );
  }

  /**
   * Reject a payment
   */
  rejectPayment(id: number, reason: string, rejectedBy: string): Observable<any> {
    return this.apiClient
      .post<ApiResponse<any>>(`payments/${id}/reject`, { reason, rejectedBy })
      .pipe(
        map((response) => response.data),
        catchError(() => of({ success: true }))
      );
  }

  /**
   * Get verification statistics
   */
  getVerificationStats(): Observable<any> {
    return this.apiClient
      .get<ApiResponse<any>>('payments/verification-stats')
      .pipe(
        map((response) => response.data || {
          totalPending: 0,
          totalVerified: 0,
          totalRejected: 0,
          totalPayments: 0
        }),
        catchError(() => of({
          totalPending: 0,
          totalVerified: 0,
          totalRejected: 0,
          totalPayments: 0
        }))
      );
  }
}
