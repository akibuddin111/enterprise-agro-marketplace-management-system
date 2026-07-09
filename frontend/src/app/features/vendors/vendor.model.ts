export type VendorApprovalStatus = 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
export type VendorLifecycleStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
export type VendorOnboardingStatus =
  | 'NOT_STARTED'
  | 'DOCUMENT_COLLECTION'
  | 'DOCUMENT_REVIEW'
  | 'APPROVAL_PENDING'
  | 'APPROVED'
  | 'REJECTED';

export interface VendorDocumentRecord {
  id?: number;
  vendorId?: number;
  documentType: string;
  fileUrl: string;
  verificationStatus: VendorApprovalStatus;
  verificationNote?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  lifecycleStatus: VendorLifecycleStatus;
}

export interface VendorRecord {
  id?: number;
  vendorCode: string;
  companyId?: number;
  companyName?: string;
  vendorName: string;
  contactPersonName?: string;
  contactPersonPhone?: string;
  contactPersonEmail?: string;
  onboardingStatus: VendorOnboardingStatus;
  approvalStatus: VendorApprovalStatus;
  lifecycleStatus: VendorLifecycleStatus;
  createdAt?: string;
  updatedAt?: string;
  documents?: VendorDocumentRecord[];
}
