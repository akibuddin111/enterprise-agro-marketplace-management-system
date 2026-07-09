import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BuyerListComponent } from './pages/buyer-list/buyer-list.component';
import { BuyerCreateComponent } from './pages/buyer-create/buyer-create.component';
import { BuyerEditComponent } from './pages/buyer-edit/buyer-edit.component';
import { BuyerDetailsComponent } from './pages/buyer-details/buyer-details.component';
import { BuyerCompanyProfileComponent } from './pages/buyer-company-profile/buyer-company-profile.component';
import { BuyerSettingsComponent } from './pages/buyer-settings/buyer-settings.component';
import { BuyerHelpComponent } from './pages/buyer-help/buyer-help.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: BuyerListComponent },
  { path: 'create', component: BuyerCreateComponent },
  { path: 'edit/:id', component: BuyerEditComponent },
  { path: 'details/:id', component: BuyerDetailsComponent },
  { path: 'company', component: BuyerCompanyProfileComponent },
  { path: 'settings', component: BuyerSettingsComponent },
  { path: 'help', component: BuyerHelpComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BuyersRoutingModule {}
