import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DiscountFormComponent } from './pages/discount-form/discount-form.component';
import { PaymentMethodFormComponent } from './pages/payment-method-form/payment-method-form.component';
import { SettingFormComponent } from './pages/setting-form/setting-form.component';
import { SettingsDashboardComponent } from './pages/settings-dashboard/settings-dashboard.component';
import { TaxRuleFormComponent } from './pages/tax-rule-form/tax-rule-form.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: SettingsDashboardComponent },
  { path: 'general', component: SettingFormComponent },
  { path: 'payment-methods', component: PaymentMethodFormComponent },
  { path: 'tax-rules', component: TaxRuleFormComponent },
  { path: 'discounts', component: DiscountFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule {}
