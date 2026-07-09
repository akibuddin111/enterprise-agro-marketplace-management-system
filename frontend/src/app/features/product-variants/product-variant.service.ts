import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ProductVariantRecord } from './product-variant.model';

const MOCK_VARIANTS: ProductVariantRecord[] = [
  {
    id: 1,
    variantCode: 'VAR-001',
    productId: 1,
    productName: 'Hybrid Rice Seed 25KG',
    sku: 'RICE-25KG-A',
    barcode: '1234567890123',
    price: 4500,
    costPrice: 3900,
    stockQuantity: 120,
    approvalStatus: 'APPROVED',
    status: 'ACTIVE'
  },
  {
    id: 2,
    variantCode: 'VAR-002',
    productId: 2,
    productName: 'Granular Urea 50KG',
    sku: 'UREA-50KG-B',
    barcode: '2345678901234',
    price: 1800,
    costPrice: 1600,
    stockQuantity: 300,
    approvalStatus: 'UNDER_REVIEW',
    status: 'ACTIVE'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductVariantService {
  constructor(private apiClient: ApiClientService) {}

  getVariants(productId?: number): Observable<ProductVariantRecord[]> {
    return this.apiClient
      .get<ApiResponse<ProductVariantRecord[]>>('product-variants', productId ? { productId } : undefined)
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_VARIANTS.filter((item) => !productId || item.productId === productId)))
      );
  }

  getVariantById(id: number): Observable<ProductVariantRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<ProductVariantRecord>>(`product-variants/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_VARIANTS.find((item) => item.id === id)))
      );
  }

  createVariant(payload: ProductVariantRecord): Observable<ProductVariantRecord> {
    return this.apiClient
      .post<ApiResponse<ProductVariantRecord>>('product-variants', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateVariant(id: number, payload: ProductVariantRecord): Observable<ProductVariantRecord> {
    return this.apiClient
      .put<ApiResponse<ProductVariantRecord>>(`product-variants/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
