export type BuyerType = 'RETAILER' | 'WHOLESALER' | 'DEALER' | 'AGRO_FARM' | 'NGO' | 'INSTITUTION';
export type BuyerStatus = 'PENDING' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface BuyerRecord {
  id?: number;
  buyerCode?: string;
  buyerName: string;
  buyerType: BuyerType;
  contactPerson: string;
  phone: string;
  email?: string;
  address?: string;
  district?: string;
  division?: string;
  tradeLicenseNo?: string;
  tinNo?: string;
  status: BuyerStatus;
  createdAt?: string;
  updatedAt?: string;
}
