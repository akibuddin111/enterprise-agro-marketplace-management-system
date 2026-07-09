import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { InventoryLevelRecord } from './inventory-level.model';

const MOCK_INVENTORY_LEVELS: InventoryLevelRecord[] = [
  {
    id: 1,
    productId: 1,
    productName: 'Hybrid Rice Seed 25KG',
    productVariantId: 1,
    productVariantCode: 'VAR-001',
    warehouseId: 1,
    warehouseName: 'Dhaka Central Warehouse',
    availableQty: 120,
    reservedQty: 15,
    damagedQty: 2,
    reorderLevel: 40,
    lifecycleStatus: 'ACTIVE',
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-21T10:15:00Z'
  },
  {
    id: 2,
    productId: 2,
    productName: 'Granular Urea 50KG',
    productVariantId: 2,
    productVariantCode: 'VAR-002',
    warehouseId: 2,
    warehouseName: 'Bogura Regional Depot',
    availableQty: 300,
    reservedQty: 60,
    damagedQty: 0,
    reorderLevel: 100,
    lifecycleStatus: 'ACTIVE',
    createdAt: '2026-04-02T11:00:00Z',
    updatedAt: '2026-04-20T14:45:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class InventoryLevelService {
  constructor(private apiClient: ApiClientService) {}

  getInventoryLevels(): Observable<InventoryLevelRecord[]> {
    return this.apiClient
      .get<ApiResponse<InventoryLevelRecord[]>>('inventory-levels')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_INVENTORY_LEVELS))
      );
  }

  getInventoryLevelById(id: number): Observable<InventoryLevelRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<InventoryLevelRecord>>(`inventory-levels/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_INVENTORY_LEVELS.find((item) => item.id === id)))
      );
  }
}
