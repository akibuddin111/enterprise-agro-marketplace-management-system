import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ProductAttributeValueRecord } from './product-attribute-value.model';

const MOCK_PRODUCT_ATTRIBUTE_VALUES: ProductAttributeValueRecord[] = [
  {
    id: 1,
    attributeValueCode: 'ATTRVAL-SIZE-25KG',
    attributeId: 1,
    attributeName: 'Size',
    value: '25 KG',
    sortOrder: 1,
    status: 'ACTIVE'
  },
  {
    id: 2,
    attributeValueCode: 'ATTRVAL-SIZE-50KG',
    attributeId: 1,
    attributeName: 'Size',
    value: '50 KG',
    sortOrder: 2,
    status: 'ACTIVE'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductAttributeValueService {
  constructor(private apiClient: ApiClientService) {}

  getProductAttributeValues(): Observable<ProductAttributeValueRecord[]> {
    return this.apiClient
      .get<ApiResponse<ProductAttributeValueRecord[]>>('product-attribute-values')
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_PRODUCT_ATTRIBUTE_VALUES))
      );
  }

  getProductAttributeValueById(id: number): Observable<ProductAttributeValueRecord | undefined> {
    return this.apiClient
      .get<ApiResponse<ProductAttributeValueRecord>>(`product-attribute-values/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(MOCK_PRODUCT_ATTRIBUTE_VALUES.find((item) => item.id === id)))
      );
  }

  createProductAttributeValue(payload: ProductAttributeValueRecord): Observable<ProductAttributeValueRecord> {
    return this.apiClient
      .post<ApiResponse<ProductAttributeValueRecord>>('product-attribute-values', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  updateProductAttributeValue(id: number, payload: ProductAttributeValueRecord): Observable<ProductAttributeValueRecord> {
    return this.apiClient
      .put<ApiResponse<ProductAttributeValueRecord>>(`product-attribute-values/${id}`, payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id }))
      );
  }
}
