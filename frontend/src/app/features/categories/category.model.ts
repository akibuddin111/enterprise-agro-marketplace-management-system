export interface CategoryRecord {
  id?: number;
  categoryCode: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  sortOrder?: number;
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
}
