import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ProductRecord } from './product.model';

interface ProductFilters {
  approvalStatus?: string | null;
  lifecycleStatus?: string | null;
  status?: string | null;
  vendorId?: number | null;
  categoryId?: number | null;
  subcategoryId?: number | null;
  brandId?: number | null;
  unitId?: number | null;
  search?: string | null;
  keyword?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private apiClient: ApiClientService) {}

  getProducts(filters?: ProductFilters): Observable<ProductRecord[]> {
    return this.apiClient
      .get<ApiResponse<ProductRecord[]>>('products', this.buildProductParams(filters))
      .pipe(map((response) => response.data));
  }

  getProductById(id: number): Observable<ProductRecord> {
    return this.apiClient
      .get<ApiResponse<ProductRecord>>(`products/${id}`)
      .pipe(map((response) => response.data));
  }

  createProduct(payload: ProductRecord): Observable<ProductRecord> {
    return this.apiClient
      .post<ApiResponse<ProductRecord>>('products', this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateProduct(id: number, payload: ProductRecord): Observable<ProductRecord> {
    return this.apiClient
      .put<ApiResponse<ProductRecord>>(`products/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteProduct(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`products/${id}`)
      .pipe(map(() => undefined));
  }

  approveProduct(id: number): Observable<ProductRecord> {
    return this.apiClient
      .post<ApiResponse<ProductRecord>>(`products/${id}/approve`, {})
      .pipe(map((response) => response.data));
  }

  rejectProduct(id: number): Observable<ProductRecord> {
    return this.apiClient
      .post<ApiResponse<ProductRecord>>(`products/${id}/reject`, {})
      .pipe(map((response) => response.data));
  }

  private toCreatePayload(payload: ProductRecord): Partial<ProductRecord> {
    return {
      productCode: payload.productCode,
      categoryId: payload.categoryId,
      subcategoryId: payload.subcategoryId,
      brandId: payload.brandId,
      unitId: payload.unitId,
      productName: payload.productName,
      shortDescription: payload.shortDescription,
      description: payload.description
    };
  }

  private toUpdatePayload(payload: ProductRecord): Partial<ProductRecord> {
    return {
      ...this.toCreatePayload(payload),
      approvalStatus: payload.approvalStatus,
      lifecycleStatus: payload.lifecycleStatus
    };
  }

  private buildProductParams(filters?: ProductFilters): Record<string, string | number | boolean> | undefined {
    if (!filters) {
      return undefined;
    }

    let params: Record<string, string | number | boolean> = {};

    params = this.appendParam(params, 'approvalStatus', filters.approvalStatus);
    params = this.appendParam(params, 'lifecycleStatus', filters.lifecycleStatus);
    params = this.appendParam(params, 'status', filters.status);
    params = this.appendParam(params, 'vendorId', filters.vendorId);
    params = this.appendParam(params, 'categoryId', filters.categoryId);
    params = this.appendParam(params, 'subcategoryId', filters.subcategoryId);
    params = this.appendParam(params, 'brandId', filters.brandId);
    params = this.appendParam(params, 'unitId', filters.unitId);
    params = this.appendParam(params, 'search', filters.search);
    params = this.appendParam(params, 'keyword', filters.keyword);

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

    if (typeof value === 'number' && (!Number.isFinite(value) || value <= 0)) {
      return params;
    }

    return { ...params, [key]: value };
  }
}
