export interface InventoryTransactionRecord {
  id?: number;
  productId?: number;
  productName?: string;
  variantId?: number;
  variantCode?: string;
  warehouseId?: number;
  warehouseName?: string;
  transactionType: string;
  referenceType?: string;
  referenceId?: string;
  quantityChange: number;
  beforeQuantity: number;
  afterQuantity: number;
  createdAt?: string;
}
