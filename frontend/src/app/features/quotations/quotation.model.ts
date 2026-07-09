export interface QuotationRecord {
  id?: number;
  quotationCode: string;
  companyId?: number;
  companyName?: string;
  workflowStatus: 'DRAFT' | 'SUBMITTED' | 'NEGOTIATING' | 'APPROVED' | 'REJECTED';
  lifecycleStatus: 'OPEN' | 'EXPIRED' | 'CONVERTED' | 'CANCELLED';
  validUntil?: string;
  createdAt?: string;
  updatedAt?: string;
}
