import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { VendorDocumentRecord, VendorRecord } from './vendor.model';

interface VendorFilters {
  approvalStatus?: string | null;
  lifecycleStatus?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class VendorService {
  private readonly endpoint = 'vendors';

  constructor(private apiClient: ApiClientService) {}

  getVendors(filters?: VendorFilters): Observable<VendorRecord[]> {
    return this.apiClient
      .get<ApiResponse<VendorRecord[]>>(this.endpoint, this.buildVendorParams(filters))
      .pipe(map((response) => response.data));
  }

  getVendorById(id: number): Observable<VendorRecord> {
    return this.apiClient
      .get<ApiResponse<VendorRecord>>(`${this.endpoint}/${id}`)
      .pipe(map((response) => response.data));
  }

  createVendor(payload: VendorRecord): Observable<VendorRecord> {
    return this.apiClient
      .post<ApiResponse<VendorRecord>>(this.endpoint, this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateVendor(id: number, payload: VendorRecord): Observable<VendorRecord> {
    return this.apiClient
      .put<ApiResponse<VendorRecord>>(`${this.endpoint}/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteVendor(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`${this.endpoint}/${id}`)
      .pipe(map(() => undefined));
  }

  restoreVendor(id: number): Observable<VendorRecord> {
    return this.apiClient
      .post<ApiResponse<VendorRecord>>(`${this.endpoint}/${id}/restore`, {})
      .pipe(map((response) => response.data));
  }

  approveVendor(id: number): Observable<VendorRecord> {
    return this.apiClient
      .post<ApiResponse<VendorRecord>>(`${this.endpoint}/${id}/approve`, {})
      .pipe(map((response) => response.data));
  }

  rejectVendor(id: number, reason?: string): Observable<VendorRecord> {
    return this.apiClient
      .post<ApiResponse<VendorRecord>>(`${this.endpoint}/${id}/reject`, { reason })
      .pipe(map((response) => response.data));
  }

  suspendVendor(id: number, reason?: string): Observable<VendorRecord> {
    return this.apiClient
      .post<ApiResponse<VendorRecord>>(`${this.endpoint}/${id}/suspend`, { reason })
      .pipe(map((response) => response.data));
  }

  getApprovalQueue(): Observable<VendorRecord[]> {
    return this.getVendors({ approvalStatus: 'PENDING' }).pipe(
      map((vendors) => vendors.filter((vendor) => vendor.approvalStatus === 'PENDING'))
    );
  }

  getDocumentReviewQueue(): Observable<VendorDocumentRecord[]> {
    return of([]);
  }

  private toCreatePayload(payload: VendorRecord): Partial<VendorRecord> {
    return {
      vendorCode: payload.vendorCode,
      companyId: payload.companyId,
      vendorName: payload.vendorName,
      contactPersonName: payload.contactPersonName,
      contactPersonPhone: payload.contactPersonPhone,
      contactPersonEmail: payload.contactPersonEmail
    };
  }

  private toUpdatePayload(payload: VendorRecord): Partial<VendorRecord> {
    return {
      ...this.toCreatePayload(payload)
    };
  }

  private buildVendorParams(filters?: VendorFilters): Record<string, string | number | boolean> | undefined {
    if (!filters) {
      return undefined;
    }

    let params: Record<string, string | number | boolean> = {};

    params = this.appendParam(params, 'approvalStatus', filters.approvalStatus);
    params = this.appendParam(params, 'lifecycleStatus', filters.lifecycleStatus);

    return Object.keys(params).length ? params : undefined;
  }

  private appendParam(
    params: Record<string, string | number | boolean>,
    key: string,
    value: string | number | boolean | null | undefined
  ): Record<string, string | number | boolean> {
    if (value === null || value === undefined) {
      return params;
    }

    if (typeof value === 'string') {
      const normalizedValue = value.trim();

      if (!normalizedValue || normalizedValue === 'undefined' || normalizedValue === 'null') {
        return params;
      }

      return { ...params, [key]: normalizedValue };
    }

    return { ...params, [key]: value };
  }
}
