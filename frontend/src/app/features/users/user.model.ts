export interface UserRecord {
  id?: number;
  userCode: string;
  fullName: string;
  email: string;
  phone: string;
  userType: 'PLATFORM' | 'VENDOR' | 'BUYER_COMPANY';
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
}
