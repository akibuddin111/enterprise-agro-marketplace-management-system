export interface CartRecord {
  id?: number;
  cartCode: string;
  companyId?: number;
  companyName?: string;
  userId?: number;
  userName?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  createdAt?: string;
  updatedAt?: string;
}
