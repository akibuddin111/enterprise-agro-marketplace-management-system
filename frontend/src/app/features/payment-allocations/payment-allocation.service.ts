import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { PaymentAllocationRecord } from './payment-allocation.model';

const MOCK_ALLOCATIONS: PaymentAllocationRecord[] = [
  {
    id: 1,
    allocationCode: 'PAL-001',
    paymentId: 1,
    paymentCode: 'PAY-001',
    invoiceId: 1,
    invoiceCode: 'INV-001',
    companyName: 'North Bengal Agro Dealers',
    allocatedAmount: 50000,
    allocationDate: '2026-04-23',
    allocationStatus: 'ALLOCATED',
    remarks: 'Allocated to principal invoice amount before tax retention release.',
    createdAt: '2026-04-23T12:30:00Z',
    updatedAt: '2026-04-23T12:30:00Z'
  },
  {
    id: 2,
    allocationCode: 'PAL-002',
    paymentId: 3,
    paymentCode: 'PAY-003',
    invoiceId: 1,
    invoiceCode: 'INV-001',
    companyName: 'North Bengal Agro Dealers',
    allocatedAmount: 8195,
    allocationDate: '2026-04-24',
    allocationStatus: 'DRAFT',
    remarks: 'Awaiting bank proof verification before final posting.',
    createdAt: '2026-04-24T09:00:00Z',
    updatedAt: '2026-04-24T09:00:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class PaymentAllocationService {
  constructor(private apiClient: ApiClientService) {}

  getAllocations(): Observable<PaymentAllocationRecord[]> {
    return this.apiClient
      .get<ApiResponse<PaymentAllocationRecord[]>>('payment-allocations')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_ALLOCATIONS))
      );
  }

  getAllocationById(id: number): Observable<PaymentAllocationRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<PaymentAllocationRecord>>(`payment-allocations/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_ALLOCATIONS.find((item) => item.id === id)))
      );
  }

  createAllocation(payload: PaymentAllocationRecord): Observable<PaymentAllocationRecord> {
    return this.apiClient
      .post<ApiResponse<PaymentAllocationRecord>>('payment-allocations', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateAllocation(id: number, payload: PaymentAllocationRecord): Observable<PaymentAllocationRecord> {
    return this.apiClient
      .put<ApiResponse<PaymentAllocationRecord>>(`payment-allocations/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
