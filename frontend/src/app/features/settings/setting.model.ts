export interface SystemSettingRecord {
  id?: number;
  settingKey: string;
  settingValue: string;
  description: string;
  updatedAt?: string;
}

export interface ConfigPaymentMethodRecord {
  id?: number;
  methodCode: string;
  name: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface TaxRuleRecord {
  id?: number;
  ruleName: string;
  rate: number;
  applicableFrom: string;
  applicableTo?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface DiscountRecord {
  id?: number;
  discountCode: string;
  name: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'INACTIVE';
}
