import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ProductAttributeRecord } from './product-attribute.model';

const MOCK_PRODUCT_ATTRIBUTES: ProductAttributeRecord[] = [
  {
    id: 1,
    attributeCode: 'ATTR-SIZE',
    attributeName: 'Size',
    inputType: 'SELECT',
    description: 'Variant size selector.',
    status: 'ACTIVE'
  },
  {
    id: 2,
    attributeCode: 'ATTR-GRADE',
    attributeName: 'Grade',
    inputType: 'TEXT',
    description: 'Procurement quality grade.',
    status: 'ACTIVE'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductAttributeService {
  constructor(private apiClient: ApiClientService) {}

  getProductAttributes(): Observable<ProductAttributeRecord[]> {
    return this.apiClient
      .get<ApiResponse<ProductAttributeRecord[]>>('product-attributes')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_PRODUCT_ATTRIBUTES))
      );
  }

  getProductAttributeById(id: number): Observable<ProductAttributeRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<ProductAttributeRecord>>(`product-attributes/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_PRODUCT_ATTRIBUTES.find((item) => item.id === id)))
      );
  }

  createProductAttribute(payload: ProductAttributeRecord): Observable<ProductAttributeRecord> {
    return this.apiClient
      .post<ApiResponse<ProductAttributeRecord>>('product-attributes', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateProductAttribute(id: number, payload: ProductAttributeRecord): Observable<ProductAttributeRecord> {
    return this.apiClient
      .put<ApiResponse<ProductAttributeRecord>>(`product-attributes/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
