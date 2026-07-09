export interface ProductVariantRecord {
  id?: number;
  variantCode: string;
  productId?: number;
  productName?: string;
  sku?: string;
  barcode?: string;
  price?: number;
  costPrice?: number;
  stockQuantity?: number;
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  createdAt?: string;
  updatedAt?: string;
}
