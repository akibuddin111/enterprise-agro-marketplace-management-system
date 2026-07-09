export interface ProductMediaRecord {
  id?: number;
  productId?: number;
  mediaType: string;
  mediaUrl?: string;
  fileUrl?: string;
  sortOrder?: number;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  createdAt?: string;
  updatedAt?: string;
}
