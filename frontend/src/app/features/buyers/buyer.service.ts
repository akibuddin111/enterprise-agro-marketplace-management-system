import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { BuyerRecord } from './buyer.model';

interface BuyerFilters {
  status?: string | null;
  buyerType?: string | null;
  division?: string | null;
  district?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class BuyerService {
  private readonly endpoint = 'buyers';

  constructor(private apiClient: ApiClientService) {}

  getAllBuyers(filters?: BuyerFilters): Observable<BuyerRecord[]> {
    return this.apiClient
      .get<ApiResponse<BuyerRecord[]>>(this.endpoint, this.buildBuyerParams(filters))
      .pipe(map((response) => response.data));
  }

  getBuyerById(id: number): Observable<BuyerRecord> {
    return this.apiClient
      .get<ApiResponse<BuyerRecord>>(`${this.endpoint}/${id}`)
      .pipe(map((response) => response.data));
  }

  createBuyer(payload: BuyerRecord): Observable<BuyerRecord> {
    return this.apiClient
      .post<ApiResponse<BuyerRecord>>(this.endpoint, this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateBuyer(id: number, payload: BuyerRecord): Observable<BuyerRecord> {
    return this.apiClient
      .put<ApiResponse<BuyerRecord>>(`${this.endpoint}/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteBuyer(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`${this.endpoint}/${id}`)
      .pipe(map(() => undefined));
  }

  activateBuyer(id: number): Observable<BuyerRecord> {
    return this.apiClient
      .post<ApiResponse<BuyerRecord>>(`${this.endpoint}/${id}/activate`, {})
      .pipe(map((response) => response.data));
  }

  inactiveBuyer(id: number): Observable<BuyerRecord> {
    return this.apiClient
      .post<ApiResponse<BuyerRecord>>(`${this.endpoint}/${id}/inactive`, {})
      .pipe(map((response) => response.data));
  }

  suspendBuyer(id: number): Observable<BuyerRecord> {
    return this.apiClient
      .post<ApiResponse<BuyerRecord>>(`${this.endpoint}/${id}/suspend`, {})
      .pipe(map((response) => response.data));
  }

  private toCreatePayload(payload: BuyerRecord): Partial<BuyerRecord> {
    return {
      buyerName: payload.buyerName,
      buyerType: payload.buyerType,
      contactPerson: payload.contactPerson,
      phone: payload.phone,
      email: payload.email,
      address: payload.address,
      district: payload.district,
      division: payload.division,
      tradeLicenseNo: payload.tradeLicenseNo,
      tinNo: payload.tinNo,
      status: payload.status
    };
  }

  private toUpdatePayload(payload: BuyerRecord): Partial<BuyerRecord> {
    return {
      ...this.toCreatePayload(payload)
    };
  }

  private buildBuyerParams(filters?: BuyerFilters): Record<string, string | number | boolean> | undefined {
    if (!filters) {
      return undefined;
    }

    let params: Record<string, string | number | boolean> = {};

    params = this.appendParam(params, 'status', filters.status);
    params = this.appendParam(params, 'buyerType', filters.buyerType);
    params = this.appendParam(params, 'division', filters.division);
    params = this.appendParam(params, 'district', filters.district);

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
