export interface PaymentMethodOption {
  id: number;
  methodCode: string;
  name: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface PaymentRecord {
  id?: number;
  paymentCode: string;
  invoiceId?: number;
  invoiceCode?: string;
  companyId?: number;
  companyName?: string;
  vendorId?: number;
  vendorName?: string;
  paymentMethodId?: number;
  paymentMethodName?: string;
  amount: number;
  paymentDate: string;
  referenceNumber?: string;
  verificationStatus: 'PENDING' | 'UNDER_REVIEW' | 'VERIFIED' | 'REJECTED';
  status: 'UNPAID' | 'PARTIALLY_PAID' | 'PAID' | 'FAILED' | 'REFUNDED';
  notes?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}
