import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { WarehouseRecord } from './warehouse.model';

@Injectable({
  providedIn: 'root'
})
export class WarehouseService {
  constructor(private apiClient: ApiClientService) {}

  getWarehouses(): Observable<WarehouseRecord[]> {
    return this.apiClient
      .get<ApiResponse<WarehouseRecord[]>>('warehouses')
      .pipe(map((response) => response.data));
  }

  getWarehouseById(id: number): Observable<WarehouseRecord> {
    return this.apiClient
      .get<ApiResponse<WarehouseRecord>>(`warehouses/${id}`)
      .pipe(map((response) => response.data));
  }

  createWarehouse(payload: WarehouseRecord): Observable<WarehouseRecord> {
    return this.apiClient
      .post<ApiResponse<WarehouseRecord>>('warehouses', this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateWarehouse(id: number, payload: WarehouseRecord): Observable<WarehouseRecord> {
    return this.apiClient
      .put<ApiResponse<WarehouseRecord>>(`warehouses/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteWarehouse(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`warehouses/${id}`)
      .pipe(map(() => undefined));
  }

  private toCreatePayload(payload: WarehouseRecord): Partial<WarehouseRecord> {
    return {
      warehouseCode: payload.warehouseCode,
      warehouseName: payload.warehouseName,
      companyId: payload.companyId,
      location: payload.location
    };
  }

  private toUpdatePayload(payload: WarehouseRecord): Partial<WarehouseRecord> {
    return {
      ...this.toCreatePayload(payload),
      status: payload.status
    };
  }
}
