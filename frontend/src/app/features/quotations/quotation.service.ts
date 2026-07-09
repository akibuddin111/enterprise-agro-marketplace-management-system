import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { QuotationRecord } from './quotation.model';

const MOCK_QUOTATIONS: QuotationRecord[] = [
  {
    id: 1,
    quotationCode: 'QT-001',
    companyId: 1,
    companyName: 'North Bengal Agro Dealers',
    workflowStatus: 'NEGOTIATING',
    lifecycleStatus: 'OPEN',
    validUntil: '2026-05-10',
    createdAt: '2026-04-20T09:00:00Z',
    updatedAt: '2026-04-21T12:15:00Z'
  },
  {
    id: 2,
    quotationCode: 'QT-002',
    companyId: 2,
    companyName: 'Delta Input Supply Ltd.',
    workflowStatus: 'APPROVED',
    lifecycleStatus: 'OPEN',
    validUntil: '2026-05-15',
    createdAt: '2026-04-18T13:30:00Z',
    updatedAt: '2026-04-22T09:45:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class QuotationService {
  constructor(private apiClient: ApiClientService) {}

  getQuotations(): Observable<QuotationRecord[]> {
    return this.apiClient
      .get<ApiResponse<QuotationRecord[]>>('quotations')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_QUOTATIONS))
      );
  }

  getQuotationById(id: number): Observable<QuotationRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<QuotationRecord>>(`quotations/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_QUOTATIONS.find((item) => item.id === id)))
      );
  }

  createQuotation(payload: QuotationRecord): Observable<QuotationRecord> {
    return this.apiClient
      .post<ApiResponse<QuotationRecord>>('quotations', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateQuotation(id: number, payload: QuotationRecord): Observable<QuotationRecord> {
    return this.apiClient
      .put<ApiResponse<QuotationRecord>>(`quotations/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
