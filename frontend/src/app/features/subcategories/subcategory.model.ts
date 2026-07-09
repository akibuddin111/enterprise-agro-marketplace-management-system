export interface SubcategoryRecord {
  id?: number;
  subcategoryCode: string;
  categoryId?: number;
  categoryName?: string;
  subcategoryName: string;
  description?: string;
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
}
