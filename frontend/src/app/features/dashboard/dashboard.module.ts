import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../shared/shared.module';
import { DashboardComponent } from './dashboard.component';
import { SupplierDashboardComponent } from './supplier-dashboard.component';
import { BuyerDashboardComponent } from './buyer-dashboard.component';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { DashboardRouterComponent } from './dashboard-router.component';
import { SmartDashboardComponent } from './smart-dashboard.component';
import { DashboardRoutingModule } from './dashboard-routing.module';

@NgModule({
  declarations: [
    DashboardComponent,
    SupplierDashboardComponent,
    BuyerDashboardComponent,
    AdminDashboardComponent,
    DashboardRouterComponent,
    SmartDashboardComponent
  ],
  imports: [CommonModule, SharedModule, DashboardRoutingModule],
  exports: [
    SupplierDashboardComponent,
    BuyerDashboardComponent,
    AdminDashboardComponent,
    DashboardRouterComponent,
    SmartDashboardComponent
  ]
})
export class DashboardModule {}
