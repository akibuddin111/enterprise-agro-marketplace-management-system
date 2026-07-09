import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { InventoryTransactionRecord } from './inventory-transaction.model';

const MOCK_TRANSACTIONS: InventoryTransactionRecord[] = [
  {
    id: 1,
    productId: 1,
    productName: 'Hybrid Rice Seed 25KG',
    variantId: 1,
    variantCode: 'VAR-001',
    warehouseId: 1,
    warehouseName: 'Dhaka Central Warehouse',
    transactionType: 'INBOUND',
    referenceType: 'PURCHASE_RECEIPT',
    referenceId: 'PR-1001',
    quantityChange: 150,
    beforeQuantity: 0,
    afterQuantity: 150,
    createdAt: '2026-04-17T09:30:00Z'
  },
  {
    id: 2,
    productId: 1,
    productName: 'Hybrid Rice Seed 25KG',
    variantId: 1,
    variantCode: 'VAR-001',
    warehouseId: 1,
    warehouseName: 'Dhaka Central Warehouse',
    transactionType: 'RESERVATION',
    referenceType: 'QUOTATION',
    referenceId: 'QT-2004',
    quantityChange: -15,
    beforeQuantity: 150,
    afterQuantity: 135,
    createdAt: '2026-04-21T10:15:00Z'
  }
];

@Injectable({
  providedIn: 'root'
})
export class InventoryTransactionService {
  constructor(private apiClient: ApiClientService) {}

  getTransactions(): Observable<InventoryTransactionRecord[]> {
    return this.apiClient
      .get<ApiResponse<InventoryTransactionRecord[]>>('inventory-transactions')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_TRANSACTIONS))
      );
  }

  getTransactionById(id: number): Observable<InventoryTransactionRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<InventoryTransactionRecord>>(`inventory-transactions/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_TRANSACTIONS.find((item) => item.id === id)))
      );
  }
}
