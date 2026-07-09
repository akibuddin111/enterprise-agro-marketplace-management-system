import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ShipmentDetailsComponent } from './pages/shipment-details/shipment-details.component';
import { ShipmentFormComponent } from './pages/shipment-form/shipment-form.component';
import { ShipmentListComponent } from './pages/shipment-list/shipment-list.component';
import { ShipmentPrintComponent } from './pages/shipment-print/shipment-print.component';
import { ShipmentTrackingComponent } from './pages/shipment-tracking/shipment-tracking.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: ShipmentListComponent },
  { path: 'create', component: ShipmentFormComponent },
  { path: 'edit/:id', component: ShipmentFormComponent },
  { path: 'details/:id', component: ShipmentDetailsComponent },
  { path: 'tracking/:id', component: ShipmentTrackingComponent },
  { path: ':id/print', component: ShipmentPrintComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ShipmentsRoutingModule {}
