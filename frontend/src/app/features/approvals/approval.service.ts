import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ApprovalRecord } from './approval.model';

const MOCK_APPROVALS: ApprovalRecord[] = [
  {
    id: 1,
    approvalCode: 'APR-001',
    entityType: 'vendor',
    entityId: 1,
    entityCode: 'VND-001',
    requestedBy: 'Vendor Ops',
    approvalLevel: 'Compliance',
    approvalStatus: 'UNDER_REVIEW',
    remarks: 'TIN and trade license validated, waiting final signoff.',
    createdAt: '2026-04-22T09:00:00Z',
    updatedAt: '2026-04-23T13:00:00Z'
  },
  {
    id: 2,
    approvalCode: 'APR-002',
    entityType: 'product',
    entityId: 2,
    entityCode: 'PRD-002',
    requestedBy: 'Catalog Team',
    approvalLevel: 'Category Lead',
    approvalStatus: 'PENDING',
    remarks: 'Composition sheet still pending upload.',
    createdAt: '2026-04-23T11:00:00Z',
    updatedAt: '2026-04-23T11:00:00Z'
  },
  {
    id: 3,
    approvalCode: 'APR-003',
    entityType: 'payment',
    entityId: 1,
    entityCode: 'PAY-001',
    requestedBy: 'Buyer Finance',
    approvalLevel: 'Finance Control',
    approvalStatus: 'PENDING',
    remarks: 'Bank transfer ref submitted.',
    createdAt: '2026-04-23T12:00:00Z',
    updatedAt: '2026-04-23T12:00:00Z'
  },
  {
    id: 4,
    approvalCode: 'APR-004',
    entityType: 'order',
    entityId: 1,
    entityCode: 'ORD-001',
    requestedBy: 'Procurement Desk',
    approvalLevel: 'Commercial',
    approvalStatus: 'APPROVED',
    actionBy: 'Super Admin',
    actionAt: '2026-04-22T15:30:00Z',
    remarks: 'Approved within buyer credit limit.',
    createdAt: '2026-04-22T10:15:00Z',
    updatedAt: '2026-04-22T15:30:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ApprovalService {
  constructor(private apiClient: ApiClientService) {}

  getApprovals(): Observable<ApprovalRecord[]> {
    return this.apiClient
      .get<ApiResponse<ApprovalRecord[]>>('approvals')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_APPROVALS))
      );
  }

  getApprovalById(id: number): Observable<ApprovalRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<ApprovalRecord>>(`approvals/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_APPROVALS.find((item) => item.id === id)))
      );
  }

  getPendingApprovals(): Observable<ApprovalRecord[]> {
    return this.getApprovals().pipe(
      map((items) => items.filter((item) => item.approvalStatus === 'PENDING' || item.approvalStatus === 'UNDER_REVIEW'))
    );
  }

  createApproval(payload: ApprovalRecord): Observable<ApprovalRecord> {
    return this.apiClient
      .post<ApiResponse<ApprovalRecord>>('approvals', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateApproval(id: number, payload: ApprovalRecord): Observable<ApprovalRecord> {
    return this.apiClient
      .put<ApiResponse<ApprovalRecord>>(`approvals/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
