import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { SubcategoryRecord } from './subcategory.model';

@Injectable({
  providedIn: 'root'
})
export class SubcategoryService {
  constructor(private apiClient: ApiClientService) {}

  // Mock agricultural B2B subcategories
  private MOCK_SUBCATEGORIES: SubcategoryRecord[] = [
    // Fertilizers subcategories
    { id: 1, subcategoryCode: 'UREA', subcategoryName: 'Urea', categoryId: 1, categoryName: 'Fertilizers', description: 'Nitrogen fertilizers', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 2, subcategoryCode: 'DAP', subcategoryName: 'DAP', categoryId: 1, categoryName: 'Fertilizers', description: 'Diammonium phosphate', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 3, subcategoryCode: 'POTASH', subcategoryName: 'Potash', categoryId: 1, categoryName: 'Fertilizers', description: 'Potassium fertilizers', approvalStatus: 'PENDING', status: 'ACTIVE' },

    // Crops subcategories
    { id: 4, subcategoryCode: 'RICE', subcategoryName: 'Rice', categoryId: 2, categoryName: 'Crops & Seeds', description: 'Rice seeds and seedlings', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 5, subcategoryCode: 'WHEAT', subcategoryName: 'Wheat', categoryId: 2, categoryName: 'Crops & Seeds', description: 'Wheat seeds and varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 6, subcategoryCode: 'MAIZE', subcategoryName: 'Maize', categoryId: 2, categoryName: 'Crops & Seeds', description: 'Corn and maize seeds', approvalStatus: 'PENDING', status: 'ACTIVE' },

    // Chemicals subcategories
    { id: 7, subcategoryCode: 'INSECTICIDES', subcategoryName: 'Insecticides', categoryId: 3, categoryName: 'Agro Chemicals', description: 'Insect control chemicals', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 8, subcategoryCode: 'HERBICIDES', subcategoryName: 'Herbicides', categoryId: 3, categoryName: 'Agro Chemicals', description: 'Weed control chemicals', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 9, subcategoryCode: 'FUNGICIDES', subcategoryName: 'Fungicides', categoryId: 3, categoryName: 'Agro Chemicals', description: 'Disease control chemicals', approvalStatus: 'PENDING', status: 'ACTIVE' },

    // Equipment subcategories
    { id: 10, subcategoryCode: 'TRACTORS', subcategoryName: 'Tractors', categoryId: 4, categoryName: 'Farm Equipment', description: 'Agricultural tractors', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 11, subcategoryCode: 'HARVESTERS', subcategoryName: 'Harvesters', categoryId: 4, categoryName: 'Farm Equipment', description: 'Harvesting machinery', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 12, subcategoryCode: 'IRRIGATION', subcategoryName: 'Irrigation', categoryId: 4, categoryName: 'Farm Equipment', description: 'Irrigation systems', approvalStatus: 'PENDING', status: 'ACTIVE' },

    // Grains subcategories
    { id: 13, subcategoryCode: 'BASMATI', subcategoryName: 'Basmati Rice', categoryId: 5, categoryName: 'Grains & Cereals', description: 'Premium basmati varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 14, subcategoryCode: 'AROMATIC', subcategoryName: 'Aromatic Rice', categoryId: 5, categoryName: 'Grains & Cereals', description: 'Aromatic rice varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },

    // Vegetables subcategories
    { id: 15, subcategoryCode: 'POTATO', subcategoryName: 'Potatoes', categoryId: 6, categoryName: 'Vegetables', description: 'Potato varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 16, subcategoryCode: 'TOMATO', subcategoryName: 'Tomatoes', categoryId: 6, categoryName: 'Vegetables', description: 'Tomato varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 17, subcategoryCode: 'ONION', subcategoryName: 'Onions', categoryId: 6, categoryName: 'Vegetables', description: 'Onion varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },

    // Fruits subcategories
    { id: 18, subcategoryCode: 'MANGO', subcategoryName: 'Mangoes', categoryId: 7, categoryName: 'Fruits', description: 'Mango varieties', approvalStatus: 'PENDING', status: 'ACTIVE' },
    { id: 19, subcategoryCode: 'BANANA', subcategoryName: 'Bananas', categoryId: 7, categoryName: 'Fruits', description: 'Banana varieties', approvalStatus: 'PENDING', status: 'ACTIVE' }
  ];

  getSubcategories(): Observable<SubcategoryRecord[]> {
    return this.apiClient
      .get<ApiResponse<SubcategoryRecord[]>>('subcategories')
      .pipe(
        map((response) => response.data),
        catchError(() => of(this.MOCK_SUBCATEGORIES))
      );
  }

  getSubcategoryById(id: number): Observable<SubcategoryRecord> {
    return this.apiClient
      .get<ApiResponse<SubcategoryRecord>>(`subcategories/${id}`)
      .pipe(
        map((response) => response.data),
        catchError(() => {
          const subcategory = this.MOCK_SUBCATEGORIES.find(s => s.id === id);
          return of(subcategory as any);
        })
      );
  }

  createSubcategory(payload: SubcategoryRecord): Observable<SubcategoryRecord> {
    return this.apiClient
      .post<ApiResponse<SubcategoryRecord>>('subcategories', this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateSubcategory(id: number, payload: SubcategoryRecord): Observable<SubcategoryRecord> {
    return this.apiClient
      .put<ApiResponse<SubcategoryRecord>>(`subcategories/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteSubcategory(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`subcategories/${id}`)
      .pipe(map(() => undefined));
  }

  private toCreatePayload(payload: SubcategoryRecord): Partial<SubcategoryRecord> {
    return {
      subcategoryCode: payload.subcategoryCode,
      subcategoryName: payload.subcategoryName,
      categoryId: payload.categoryId,
      description: payload.description
    };
  }

  private toUpdatePayload(payload: SubcategoryRecord): Partial<SubcategoryRecord> {
    return {
      ...this.toCreatePayload(payload),
      approvalStatus: payload.approvalStatus,
      status: payload.status
    };
  }
}