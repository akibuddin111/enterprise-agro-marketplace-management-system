export interface BrandRecord {
  id?: number;
  brandCode: string;
  brandName: string;
  description?: string;
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
}
