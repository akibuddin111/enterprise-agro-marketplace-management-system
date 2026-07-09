import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { InvoiceItemRecord } from './invoice-item.model';

const MOCK_INVOICE_ITEMS: InvoiceItemRecord[] = [
  {
    id: 1,
    invoiceId: 1,
    variantId: 1,
    variantCode: 'VAR-001',
    quantity: 10,
    unitPrice: 4400,
    totalPrice: 44000,
    createdAt: '2026-04-22T12:30:00Z',
    updatedAt: '2026-04-22T13:00:00Z'
  },
  {
    id: 2,
    invoiceId: 1,
    variantId: 2,
    variantCode: 'VAR-002',
    quantity: 20,
    unitPrice: 1750,
    totalPrice: 35000,
    createdAt: '2026-04-22T12:45:00Z',
    updatedAt: '2026-04-22T13:10:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class InvoiceItemService {
  constructor(private apiClient: ApiClientService) {}

  getInvoiceItems(invoiceId?: number): Observable<InvoiceItemRecord[]> {
    return this.apiClient
      .get<ApiResponse<InvoiceItemRecord[]>>('invoice-items', invoiceId ? { invoiceId } : undefined)
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_INVOICE_ITEMS.filter((item) => !invoiceId || item.invoiceId === invoiceId)))
      );
  }

  getInvoiceItemById(id: number): Observable<InvoiceItemRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<InvoiceItemRecord>>(`invoice-items/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_INVOICE_ITEMS.find((item) => item.id === id)))
      );
  }

  createInvoiceItem(payload: InvoiceItemRecord): Observable<InvoiceItemRecord> {
    return this.apiClient
      .post<ApiResponse<InvoiceItemRecord>>('invoice-items', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateInvoiceItem(id: number, payload: InvoiceItemRecord): Observable<InvoiceItemRecord> {
    return this.apiClient
      .put<ApiResponse<InvoiceItemRecord>>(`invoice-items/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
