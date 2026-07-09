export interface ApprovalRecord {
  id?: number;
  approvalCode: string;
  entityType: 'vendor' | 'product' | 'order' | 'payment';
  entityId: number;
  entityCode: string;
  requestedBy: string;
  approvalLevel: string;
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  remarks?: string;
  actionBy?: string;
  actionAt?: string;
  createdAt?: string;
  updatedAt?: string;
}
