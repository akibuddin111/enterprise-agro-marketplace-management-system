import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { UnitRecord } from './unit.model';

@Injectable({
  providedIn: 'root'
})
export class UnitService {
  constructor(private apiClient: ApiClientService) {}

  // Mock agricultural B2B units
  private MOCK_UNITS: UnitRecord[] = [
    { id: 1, unitCode: 'KG', unitName: 'Kilogram', description: 'Kilogram (kg)', status: 'ACTIVE' as any },
    { id: 2, unitCode: 'GRAM', unitName: 'Gram', description: 'Gram (gm)', status: 'ACTIVE' as any },
    { id: 3, unitCode: 'TON', unitName: 'Ton', description: 'Metric Ton (MT)', status: 'ACTIVE' as any },
    { id: 4, unitCode: 'PIECE', unitName: 'Piece', description: 'Individual pieces', status: 'ACTIVE' as any },
    { id: 5, unitCode: 'BAG', unitName: 'Bag', description: 'Bags (50kg standard)', status: 'ACTIVE' as any },
    { id: 6, unitCode: 'LITER', unitName: 'Liter', description: 'Liter (L)', status: 'ACTIVE' as any },
    { id: 7, unitCode: 'ML', unitName: 'Milliliter', description: 'Milliliter (ml)', status: 'ACTIVE' as any },
    { id: 8, unitCode: 'BOX', unitName: 'Box', description: 'Box (varies)', status: 'ACTIVE' as any },
    { id: 9, unitCode: 'PACK', unitName: 'Pack', description: 'Pack (varies)', status: 'ACTIVE' as any },
    { id: 10, unitCode: 'BUNDLE', unitName: 'Bundle', description: 'Bundle (varies)', status: 'ACTIVE' as any }
  ];

  getUnits(): Observable<UnitRecord[]> {
    return this.apiClient
      .get<ApiResponse<UnitRecord[]>>('units')
      .pipe(
        map((response) => response.data),
        catchError(() => of(this.MOCK_UNITS))
      );
  }

  getUnitById(id: number): Observable<UnitRecord> {
    return this.apiClient
      .get<ApiResponse<UnitRecord>>(`units/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => {
          const unit = this.MOCK_UNITS.find(u => u.id === id);
          return of(unit as any);
        })
      );
  }

  createUnit(payload: UnitRecord): Observable<UnitRecord> {
    return this.apiClient
      .post<ApiResponse<UnitRecord>>('units', this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateUnit(id: number, payload: UnitRecord): Observable<UnitRecord> {
    return this.apiClient
      .put<ApiResponse<UnitRecord>>(`units/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteUnit(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`units/${id}`)
      .pipe(map(() => undefined));
  }

  private toCreatePayload(payload: UnitRecord): Partial<UnitRecord> {
    return {
      unitCode: payload.unitCode,
      unitName: payload.unitName,
      description: payload.description
    };
  }

  private toUpdatePayload(payload: UnitRecord): Partial<UnitRecord> {
    return {
      ...this.toCreatePayload(payload),
      status: payload.status
    };
  }
}