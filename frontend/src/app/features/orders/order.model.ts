export interface OrderRecord {
  id?: number;
  orderCode: string;
  companyId?: number;
  companyName?: string;
  quotationId?: number;
  quotationCode?: string;
  approvalStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  lifecycleStatus: 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED';
  financialStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'PAID' | 'FAILED' | 'REFUNDED';
  shipmentStatus: 'PENDING' | 'PICKED' | 'DISPATCHED' | 'IN_TRANSIT' | 'DELIVERED' | 'RETURNED' | 'CANCELLED';
  orderDate?: string;
  subtotal?: number;
  taxTotal?: number;
  discountTotal?: number;
  grandTotal?: number;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}
