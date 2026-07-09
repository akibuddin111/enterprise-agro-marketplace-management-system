export interface QuotationItemRecord {
  id?: number;
  quotationId?: number;
  variantId?: number;
  variantCode?: string;
  requestedQuantity: number;
  quotedPrice?: number;
  approvedQuantity?: number;
  createdAt?: string;
  updatedAt?: string;
}
