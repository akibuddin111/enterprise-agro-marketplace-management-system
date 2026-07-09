import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { CategoryRecord } from './category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  constructor(private apiClient: ApiClientService) {}

  // Mock agricultural B2B categories
  private MOCK_CATEGORIES: CategoryRecord[] = [
    {
      id: 1,
      categoryCode: 'FERTILIZERS',
      name: 'Fertilizers',
      slug: 'fertilizers',
      description: 'Agricultural fertilizers and soil nutrients',
      imageUrl: '',
      sortOrder: 1,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 2,
      categoryCode: 'CROPS',
      name: 'Crops & Seeds',
      slug: 'crops-seeds',
      description: 'Agricultural seeds and planting materials',
      imageUrl: '',
      sortOrder: 2,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 3,
      categoryCode: 'CHEMICALS',
      name: 'Agro Chemicals',
      slug: 'agro-chemicals',
      description: 'Pesticides, herbicides, and crop protection',
      imageUrl: '',
      sortOrder: 3,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 4,
      categoryCode: 'EQUIPMENT',
      name: 'Farm Equipment',
      slug: 'farm-equipment',
      description: 'Agricultural machinery and equipment',
      imageUrl: '',
      sortOrder: 4,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 5,
      categoryCode: 'GRAINS',
      name: 'Grains & Cereals',
      slug: 'grains-cereals',
      description: 'Rice, wheat, maize, and other grains',
      imageUrl: '',
      sortOrder: 5,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 6,
      categoryCode: 'VEGETABLES',
      name: 'Vegetables',
      slug: 'vegetables',
      description: 'Fresh and processed vegetables',
      imageUrl: '',
      sortOrder: 6,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 7,
      categoryCode: 'FRUITS',
      name: 'Fruits',
      slug: 'fruits',
      description: 'Tropical and seasonal fruits',
      imageUrl: '',
      sortOrder: 7,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    },
    {
      id: 8,
      categoryCode: 'LIVESTOCK',
      name: 'Livestock & Feed',
      slug: 'livestock-feed',
      description: 'Animal feed and livestock supplies',
      imageUrl: '',
      sortOrder: 8,
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    }
  ];

  getCategories(): Observable<CategoryRecord[]> {
    // Try API first, fallback to mock data
    return this.apiClient
      .get<ApiResponse<CategoryRecord[]>>('categories')
      .pipe(
        map((response) => response.data),
        catchError(() => of(this.MOCK_CATEGORIES))
      );
  }

  getCategoryById(id: number): Observable<CategoryRecord> {
    return this.apiClient
      .get<ApiResponse<CategoryRecord>>(`categories/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => {
          const category = this.MOCK_CATEGORIES.find(c => c.id === id);
          return of(category as any);
        })
      );
  }

  createCategory(payload: CategoryRecord): Observable<CategoryRecord> {
    return this.apiClient
      .post<ApiResponse<CategoryRecord>>('categories', this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateCategory(id: number, payload: CategoryRecord): Observable<CategoryRecord> {
    return this.apiClient
      .put<ApiResponse<CategoryRecord>>(`categories/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteCategory(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`categories/${id}`)
      .pipe(map(() => undefined));
  }

  private toCreatePayload(payload: CategoryRecord): Partial<CategoryRecord> {
    return {
      categoryCode: payload.categoryCode,
      name: payload.name,
      slug: payload.slug,
      description: payload.description,
      imageUrl: payload.imageUrl,
      sortOrder: payload.sortOrder
    };
  }

  private toUpdatePayload(payload: CategoryRecord): Partial<CategoryRecord> {
    return {
      ...this.toCreatePayload(payload),
      approvalStatus: payload.approvalStatus,
      status: payload.status
    };
  }
}