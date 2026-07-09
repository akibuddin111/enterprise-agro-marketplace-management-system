import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { DiscountFormComponent } from './pages/discount-form/discount-form.component';
import { PaymentMethodFormComponent } from './pages/payment-method-form/payment-method-form.component';
import { SettingFormComponent } from './pages/setting-form/setting-form.component';
import { SettingsDashboardComponent } from './pages/settings-dashboard/settings-dashboard.component';
import { TaxRuleFormComponent } from './pages/tax-rule-form/tax-rule-form.component';
import { SettingsRoutingModule } from './settings-routing.module';

@NgModule({
  declarations: [
    SettingsDashboardComponent,
    SettingFormComponent,
    PaymentMethodFormComponent,
    TaxRuleFormComponent,
    DiscountFormComponent
  ],
  imports: [SharedModule, SettingsRoutingModule]
})
export class SettingsModule {}
