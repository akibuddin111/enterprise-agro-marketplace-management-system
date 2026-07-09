import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { BrandRecord } from './brand.model';

@Injectable({
  providedIn: 'root'
})
export class BrandService {
  constructor(private apiClient: ApiClientService) {}

  // Mock agricultural B2B brands
  private MOCK_BRANDS: BrandRecord[] = [
    { id: 1, brandCode: 'PRAN', brandName: 'PRAN', description: 'PRAN Agro Limited', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 2, brandCode: 'ACI', brandName: 'ACI', description: 'ACI Limited', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 3, brandCode: 'SQALE', brandName: 'Square', description: 'Square Toiletries Ltd', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 4, brandCode: 'BAYER', brandName: 'Bayer', description: 'Bayer CropScience', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 5, brandCode: 'SYNGENTA', brandName: 'Syngenta', description: 'Syngenta Bangladesh', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 6, brandCode: 'MOSHAH', brandName: 'Mosharrof', description: 'Mosharrof Fertilizer', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 7, brandCode: 'PETROBANGLA', brandName: 'Petrobangla', description: 'Petrobangla Fertilizer', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 8, brandCode: 'LOCAL', brandName: 'Local Brand', description: 'Generic local brands', approvalStatus: 'APPROVED', status: 'ACTIVE' },
    { id: 9, brandCode: 'UNBRANDED', brandName: 'Unbranded', description: 'Unbranded products', approvalStatus: 'APPROVED', status: 'ACTIVE' }
  ];

  getBrands(): Observable<BrandRecord[]> {
    return this.apiClient
      .get<ApiResponse<BrandRecord[]>>('brands')
      .pipe(
        map((response) => response.data),
        catchError(() => of(this.MOCK_BRANDS))
      );
  }

  getBrandById(id: number): Observable<BrandRecord> {
    return this.apiClient
      .get<ApiResponse<BrandRecord>>(`brands/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => {
          const brand = this.MOCK_BRANDS.find(b => b.id === id);
          return of(brand as any);
        })
      );
  }

  createBrand(payload: BrandRecord): Observable<BrandRecord> {
    return this.apiClient
      .post<ApiResponse<BrandRecord>>('brands', this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateBrand(id: number, payload: BrandRecord): Observable<BrandRecord> {
    return this.apiClient
      .put<ApiResponse<BrandRecord>>(`brands/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteBrand(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`brands/${id}`)
      .pipe(map(() => undefined));
  }

  private toCreatePayload(payload: BrandRecord): Partial<BrandRecord> {
    return {
      brandCode: payload.brandCode,
      brandName: payload.brandName,
      description: payload.description
    };
  }

  private toUpdatePayload(payload: BrandRecord): Partial<BrandRecord> {
    return {
      ...this.toCreatePayload(payload),
      approvalStatus: payload.approvalStatus,
      status: payload.status
    };
  }
}