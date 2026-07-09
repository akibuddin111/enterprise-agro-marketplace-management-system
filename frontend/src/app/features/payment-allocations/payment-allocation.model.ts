export interface PaymentAllocationRecord {
  id?: number;
  allocationCode: string;
  paymentId?: number;
  paymentCode?: string;
  invoiceId?: number;
  invoiceCode?: string;
  companyName?: string;
  allocatedAmount: number;
  allocationDate: string;
  allocationStatus: 'DRAFT' | 'ALLOCATED' | 'DISPUTED' | 'REVERSED';
  remarks?: string;
  createdAt?: string;
  updatedAt?: string;
}
