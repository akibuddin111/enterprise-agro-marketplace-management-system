import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { BuyerListComponent } from './pages/buyer-list/buyer-list.component';
import { BuyerCreateComponent } from './pages/buyer-create/buyer-create.component';
import { BuyerEditComponent } from './pages/buyer-edit/buyer-edit.component';
import { BuyerDetailsComponent } from './pages/buyer-details/buyer-details.component';
import { BuyerCompanyProfileComponent } from './pages/buyer-company-profile/buyer-company-profile.component';
import { BuyerSettingsComponent } from './pages/buyer-settings/buyer-settings.component';
import { BuyerHelpComponent } from './pages/buyer-help/buyer-help.component';
import { BuyersRoutingModule } from './buyers-routing.module';

@NgModule({
  declarations: [
    BuyerListComponent,
    BuyerCreateComponent,
    BuyerEditComponent,
    BuyerDetailsComponent,
    BuyerCompanyProfileComponent,
    BuyerSettingsComponent,
    BuyerHelpComponent
  ],
  imports: [SharedModule, BuyersRoutingModule]
})
export class BuyersModule {}
