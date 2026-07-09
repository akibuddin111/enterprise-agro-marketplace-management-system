export interface Company {
  id?: number;
  companyCode: string;
  companyName: string;
  companyType: 'PLATFORM' | 'VENDOR' | 'BUYER';
  email?: string;
  phone?: string;
  tradeLicenseNumber?: string;
  taxNumber?: string;
  logoUrl?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  district?: string;
  country?: string;
  postalCode?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
  createdAt?: string;
  updatedAt?: string;
}
