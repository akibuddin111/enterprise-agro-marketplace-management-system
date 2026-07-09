import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { InvoiceRecord } from './invoice.model';

const MOCK_INVOICES: InvoiceRecord[] = [
  {
    id: 1,
    invoiceCode: 'INV-001',
    orderId: 1,
    orderCode: 'ORD-001',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    lifecycleStatus: 'ISSUED',
    financialStatus: 'PARTIALLY_PAID',
    invoiceDate: '2026-04-22',
    dueDate: '2026-05-05',
    subtotal: 79000,
    taxTotal: 3950,
    discountTotal: 1000,
    grandTotal: 81950,
    paidTotal: 58195,
    dueTotal: 23755,
    createdAt: '2026-04-22T12:00:00Z',
    updatedAt: '2026-04-22T15:30:00Z'
  },
  {
    id: 2,
    invoiceCode: 'INV-002',
    orderId: 2,
    orderCode: 'ORD-002',
    companyId: 2,
    companyName: 'Delta Input Supply Ltd.',
    lifecycleStatus: 'PAID',
    financialStatus: 'PAID',
    invoiceDate: '2026-04-21',
    dueDate: '2026-05-03',
    subtotal: 65000,
    taxTotal: 3250,
    discountTotal: 500,
    grandTotal: 67750,
    paidTotal: 67750,
    dueTotal: 0,
    createdAt: '2026-04-21T14:00:00Z',
    updatedAt: '2026-04-22T09:15:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  constructor(private apiClient: ApiClientService) {}

  getInvoices(): Observable<InvoiceRecord[]> {
    return this.apiClient
      .get<ApiResponse<InvoiceRecord[]>>('invoices')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_INVOICES))
      );
  }

  getInvoiceById(id: number): Observable<InvoiceRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<InvoiceRecord>>(`invoices/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_INVOICES.find((item) => item.id === id)))
      );
  }

  createInvoice(payload: InvoiceRecord): Observable<InvoiceRecord> {
    return this.apiClient
      .post<ApiResponse<InvoiceRecord>>('invoices', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateInvoice(id: number, payload: InvoiceRecord): Observable<InvoiceRecord> {
    return this.apiClient
      .put<ApiResponse<InvoiceRecord>>(`invoices/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }

  deleteInvoice(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`invoices/${id}`)
      .pipe(map(() => undefined));
  }
}
