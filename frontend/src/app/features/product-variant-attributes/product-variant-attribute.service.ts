import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ProductVariantAttributeRecord } from './product-variant-attribute.model';

const MOCK_VARIANT_ATTRIBUTES: ProductVariantAttributeRecord[] = [
  {
    id: 1,
    variantId: 1,
    variantCode: 'VAR-001',
    attributeId: 1,
    attributeName: 'Size',
    attributeValueId: 1,
    attributeValue: '25 KG'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductVariantAttributeService {
  constructor(private apiClient: ApiClientService) {}

  getVariantAttributes(variantId: number): Observable<ProductVariantAttributeRecord[]> {
    return this.apiClient
      .get<ApiResponse<ProductVariantAttributeRecord[]>>('product-variant-attributes', { variantId })
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_VARIANT_ATTRIBUTES.filter((item) => item.variantId === variantId)))
      );
  }

  createVariantAttribute(payload: ProductVariantAttributeRecord): Observable<ProductVariantAttributeRecord> {
    return this.apiClient
      .post<ApiResponse<ProductVariantAttributeRecord>>('product-variant-attributes', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }
}
