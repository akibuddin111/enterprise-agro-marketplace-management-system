import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { ProductMediaRecord } from './product-media.model';

const MOCK_MEDIA: ProductMediaRecord[] = [
  { id: 1, productId: 1, mediaType: 'IMAGE', mediaUrl: '/assets/mock/product-seed-front.jpg', fileUrl: '/assets/mock/product-seed-front.jpg', sortOrder: 1, status: 'ACTIVE' },
  { id: 2, productId: 1, mediaType: 'IMAGE', mediaUrl: '/assets/mock/product-seed-back.jpg', fileUrl: '/assets/mock/product-seed-back.jpg', sortOrder: 2, status: 'ACTIVE' }
];

@Injectable({
  providedIn: 'root'
})
export class ProductMediaService {
  constructor(private apiClient: ApiClientService) {}

  getProductMedia(productId: number): Observable<ProductMediaRecord[]> {
    return this.apiClient
      .get<ApiResponse<ProductMediaRecord[]>>('product-media', { productId })
      .pipe(
        map((response) => response.data || []),
        catchError(() => of(MOCK_MEDIA.filter((item) => item.productId === productId)))
      );
  }

  createProductMedia(payload: ProductMediaRecord): Observable<ProductMediaRecord> {
    return this.apiClient
      .post<ApiResponse<ProductMediaRecord>>('product-media', payload)
      .pipe(
        map((response) => response.data),
        catchError(() => of({ ...payload, id: Date.now() }))
      );
  }

  uploadProductImage(productId: number, image: File): Observable<ProductMediaRecord> {
    const formData = new FormData();
    formData.append('productId', productId.toString());
    formData.append('image', image);

    return this.apiClient
      .post<ApiResponse<ProductMediaRecord>>('product-media/upload-image', formData)
      .pipe(
        map((response) => response.data),
        catchError(() => of({
          id: Date.now(),
          productId,
          mediaType: 'IMAGE',
          mediaUrl: URL.createObjectURL(image),
          fileUrl: '/uploads/' + image.name,
          sortOrder: 0,
          status: 'ACTIVE' as const
        }))
      );
  }
}
