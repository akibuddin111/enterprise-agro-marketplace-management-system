export interface ProductRecord {
  id?: number;
  productCode: string;
  vendorId?: number;
  vendorName?: string;
  categoryId?: number;
  categoryName?: string;
  subcategoryId?: number;
  subcategoryName?: string;
  brandId?: number;
  brandName?: string;
  unitId?: number;
  unitName?: string;
  productName: string;
  shortDescription?: string;
  description?: string;
  workflowStatus: 'READY_FOR_REVIEW' | 'READY_FOR_QUOTATION' | 'LIVE' | 'REJECTED' | 'ARCHIVED';
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  lifecycleStatus: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';

  // B2B Specific Fields
  pricePerUnit?: number;
  minimumOrderQuantity?: number;
  availableStock?: number;
  leadTimeDays?: number;

  createdAt?: string;
  updatedAt?: string;
}
