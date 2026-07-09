import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { WarehouseDetailsComponent } from './pages/warehouse-details/warehouse-details.component';
import { WarehouseFormComponent } from './pages/warehouse-form/warehouse-form.component';
import { WarehouseListComponent } from './pages/warehouse-list/warehouse-list.component';
import { WarehousesRoutingModule } from './warehouses-routing.module';

@NgModule({
  declarations: [WarehouseListComponent, WarehouseFormComponent, WarehouseDetailsComponent],
  imports: [SharedModule, WarehousesRoutingModule]
})
export class WarehousesModule {}
