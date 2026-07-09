import { Component, OnInit } from '@angular/core';

import { SettingService } from '../../setting.service';
import { ConfigPaymentMethodRecord, DiscountRecord, SystemSettingRecord, TaxRuleRecord } from '../../setting.model';

@Component({
  selector: 'app-settings-dashboard',
  template: `
    <app-page-header
      title="Settings & Configuration"
      subtitle="Maintain operational settings, payment methods, tax rules, and commercial discount configuration.">
    </app-page-header>

    <div class="row g-3">
      <div class="col-lg-6">
        <div class="card admin-card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5 class="mb-0">System Settings</h5>
              <a class="btn btn-sm btn-outline-primary" routerLink="/settings/general">Edit</a>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom" *ngFor="let item of systemSettings">
              <span>{{ item.settingKey }}</span>
              <strong>{{ item.settingValue }}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="card admin-card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5 class="mb-0">Payment Methods</h5>
              <a class="btn btn-sm btn-outline-primary" routerLink="/settings/payment-methods">Edit</a>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom" *ngFor="let item of paymentMethods">
              <span>{{ item.name }}</span>
              <strong>{{ item.status }}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="card admin-card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5 class="mb-0">Tax Rules</h5>
              <a class="btn btn-sm btn-outline-primary" routerLink="/settings/tax-rules">Edit</a>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom" *ngFor="let item of taxRules">
              <span>{{ item.ruleName }}</span>
              <strong>{{ item.rate }}%</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="card admin-card h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <h5 class="mb-0">Discounts</h5>
              <a class="btn btn-sm btn-outline-primary" routerLink="/settings/discounts">Edit</a>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom" *ngFor="let item of discounts">
              <span>{{ item.name }}</span>
              <strong>{{ item.discountValue }}{{ item.discountType === 'PERCENTAGE' ? '%' : '' }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SettingsDashboardComponent implements OnInit {
  systemSettings: SystemSettingRecord[] = [];
  paymentMethods: ConfigPaymentMethodRecord[] = [];
  taxRules: TaxRuleRecord[] = [];
  discounts: DiscountRecord[] = [];

  constructor(private settingService: SettingService) {}

  ngOnInit(): void {
    this.settingService.getSystemSettings().subscribe((items) => (this.systemSettings = items));
    this.settingService.getPaymentMethods().subscribe((items) => (this.paymentMethods = items));
    this.settingService.getTaxRules().subscribe((items) => (this.taxRules = items));
    this.settingService.getDiscounts().subscribe((items) => (this.discounts = items));
  }
}
