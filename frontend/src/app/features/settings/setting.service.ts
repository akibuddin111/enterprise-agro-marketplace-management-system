import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { ConfigPaymentMethodRecord, DiscountRecord, SystemSettingRecord, TaxRuleRecord } from './setting.model';

const SYSTEM_SETTINGS: SystemSettingRecord[] = [
  {
    id: 1,
    settingKey: 'marketplace.default_currency',
    settingValue: 'BDT',
    description: 'Base operating currency for admin and finance reporting.',
    updatedAt: '2026-04-24T09:30:00Z'
  },
  {
    id: 2,
    settingKey: 'workflow.order_approval_required',
    settingValue: 'true',
    description: 'Require commercial approval before order confirmation.',
    updatedAt: '2026-04-24T09:30:00Z'
  }
];

const PAYMENT_METHODS: ConfigPaymentMethodRecord[] = [
  { id: 1, methodCode: 'bank_transfer', name: 'Bank Transfer', description: 'Corporate bank-to-bank transfer', status: 'ACTIVE' },
  { id: 2, methodCode: 'credit_terms', name: 'Credit Terms', description: 'Approved buyer credit arrangement', status: 'ACTIVE' }
];

const TAX_RULES: TaxRuleRecord[] = [
  { id: 1, ruleName: 'Standard VAT', rate: 5, applicableFrom: '2026-01-01', status: 'ACTIVE' },
  { id: 2, ruleName: 'Agro Machinery VAT', rate: 7.5, applicableFrom: '2026-01-01', status: 'ACTIVE' }
];

const DISCOUNTS: DiscountRecord[] = [
  {
    id: 1,
    discountCode: 'DEALER-Q2',
    name: 'Dealer Q2 Rebate',
    discountType: 'PERCENTAGE',
    discountValue: 2.5,
    startDate: '2026-04-01',
    endDate: '2026-06-30',
    status: 'ACTIVE'
  }
];

@Injectable({
  providedIn: 'root'
})
export class SettingService {
  getSystemSettings(): Observable<SystemSettingRecord[]> {
    return of(SYSTEM_SETTINGS);
  }

  getPaymentMethods(): Observable<ConfigPaymentMethodRecord[]> {
    return of(PAYMENT_METHODS);
  }

  getTaxRules(): Observable<TaxRuleRecord[]> {
    return of(TAX_RULES);
  }

  getDiscounts(): Observable<DiscountRecord[]> {
    return of(DISCOUNTS);
  }

  saveSystemSetting(payload: SystemSettingRecord): Observable<SystemSettingRecord> {
    return of({ ...payload, id: payload.id || Date.now() });
  }

  savePaymentMethod(payload: ConfigPaymentMethodRecord): Observable<ConfigPaymentMethodRecord> {
    return of({ ...payload, id: payload.id || Date.now() });
  }

  saveTaxRule(payload: TaxRuleRecord): Observable<TaxRuleRecord> {
    return of({ ...payload, id: payload.id || Date.now() });
  }

  saveDiscount(payload: DiscountRecord): Observable<DiscountRecord> {
    return of({ ...payload, id: payload.id || Date.now() });
  }
}
