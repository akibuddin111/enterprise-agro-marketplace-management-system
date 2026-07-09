export interface InvoiceRecord {
  id?: number;
  invoiceCode: string;
  orderId?: number;
  orderCode?: string;
  companyId?: number;
  companyName?: string;
  lifecycleStatus: 'DRAFT' | 'ISSUED' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'VOID';
  financialStatus: 'UNPAID' | 'PARTIALLY_PAID' | 'PAID' | 'FAILED' | 'REFUNDED';
  invoiceDate?: string;
  dueDate?: string;
  subtotal?: number;
  taxTotal?: number;
  discountTotal?: number;
  grandTotal?: number;
  paidTotal?: number;
  dueTotal?: number;
  createdAt?: string;
  updatedAt?: string;
  items?: InvoiceItemRecord[];
}

export interface InvoiceItemRecord {
  id?: number;
  invoiceId?: number;
  productName?: string;
  variantId?: number;
  variantCode?: string;
  quantity: number;
  unitPrice?: number;
  totalPrice?: number;
  createdAt?: string;
  updatedAt?: string;
}
