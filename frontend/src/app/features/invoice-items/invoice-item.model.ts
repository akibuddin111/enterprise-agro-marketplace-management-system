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
