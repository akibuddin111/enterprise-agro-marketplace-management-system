import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { QuotationItemRecord } from './quotation-item.model';

const MOCK_QUOTATION_ITEMS: QuotationItemRecord[] = [
  {
    id: 1,
    quotationId: 1,
    variantId: 1,
    variantCode: 'VAR-001',
    requestedQuantity: 10,
    quotedPrice: 4400,
    approvedQuantity: 10,
    createdAt: '2026-04-20T09:30:00Z',
    updatedAt: '2026-04-21T11:00:00Z'
  },
  {
    id: 2,
    quotationId: 1,
    variantId: 2,
    variantCode: 'VAR-002',
    requestedQuantity: 25,
    quotedPrice: 1750,
    approvedQuantity: 20,
    createdAt: '2026-04-20T10:00:00Z',
    updatedAt: '2026-04-21T11:15:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class QuotationItemService {
  constructor(private apiClient: ApiClientService) {}

  getQuotationItems(quotationId?: number): Observable<QuotationItemRecord[]> {
    return this.apiClient
      .get<ApiResponse<QuotationItemRecord[]>>('quotation-items', quotationId ? { quotationId } : undefined)
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_QUOTATION_ITEMS.filter((item) => !quotationId || item.quotationId === quotationId)))
      );
  }

  getQuotationItemById(id: number): Observable<QuotationItemRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<QuotationItemRecord>>(`quotation-items/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_QUOTATION_ITEMS.find((item) => item.id === id)))
      );
  }

  createQuotationItem(payload: QuotationItemRecord): Observable<QuotationItemRecord> {
    return this.apiClient
      .post<ApiResponse<QuotationItemRecord>>('quotation-items', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateQuotationItem(id: number, payload: QuotationItemRecord): Observable<QuotationItemRecord> {
    return this.apiClient
      .put<ApiResponse<QuotationItemRecord>>(`quotation-items/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
