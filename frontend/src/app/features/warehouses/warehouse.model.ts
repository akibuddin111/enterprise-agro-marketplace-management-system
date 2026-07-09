export interface WarehouseRecord {
  id?: number;
  warehouseCode: string;
  companyId?: number;
  companyName?: string;
  warehouseName: string;
  location: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
  createdAt?: string;
  updatedAt?: string;
}
