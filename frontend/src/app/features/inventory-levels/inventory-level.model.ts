export interface InventoryLevelRecord {
  id?: number;
  productId?: number;
  productName?: string;
  productVariantId?: number;
  productVariantCode?: string;
  warehouseId?: number;
  warehouseName?: string;
  availableQty: number;
  reservedQty: number;
  damagedQty: number;
  reorderLevel: number;
  lifecycleStatus: 'ACTIVE' | 'INACTIVE';
  createdAt?: string;
  updatedAt?: string;
}
