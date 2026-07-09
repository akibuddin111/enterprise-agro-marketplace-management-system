import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SmartDashboardComponent } from './smart-dashboard.component';
import { BuyerDashboardComponent } from './buyer-dashboard.component';
import { SupplierDashboardComponent } from './supplier-dashboard.component';
import { AdminDashboardComponent } from './admin-dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: SmartDashboardComponent
  },
  {
    path: 'buyer',
    component: BuyerDashboardComponent
  },
  {
    path: 'supplier',
    component: SupplierDashboardComponent
  },
  {
    path: 'admin',
    component: AdminDashboardComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
