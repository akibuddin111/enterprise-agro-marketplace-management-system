import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ShipmentDetailsComponent } from './pages/shipment-details/shipment-details.component';
import { ShipmentFormComponent } from './pages/shipment-form/shipment-form.component';
import { ShipmentListComponent } from './pages/shipment-list/shipment-list.component';
import { ShipmentPrintComponent } from './pages/shipment-print/shipment-print.component';
import { ShipmentTrackingComponent } from './pages/shipment-tracking/shipment-tracking.component';
import { ShipmentsRoutingModule } from './shipments-routing.module';

@NgModule({
  declarations: [ShipmentListComponent, ShipmentDetailsComponent, ShipmentFormComponent, ShipmentTrackingComponent, ShipmentPrintComponent],
  imports: [SharedModule, ShipmentsRoutingModule]
})
export class ShipmentsModule {}
