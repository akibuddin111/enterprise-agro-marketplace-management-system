import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { InventoryLevelDetailsComponent } from './pages/inventory-level-details/inventory-level-details.component';
import { InventoryLevelListComponent } from './pages/inventory-level-list/inventory-level-list.component';
import { InventoryDashboardComponent } from './pages/inventory-dashboard/inventory-dashboard.component';
import { InventoryLevelsRoutingModule } from './inventory-levels-routing.module';

@NgModule({
  declarations: [
    InventoryLevelListComponent,
    InventoryLevelDetailsComponent,
    InventoryDashboardComponent
  ],
  imports: [SharedModule, InventoryLevelsRoutingModule]
})
export class InventoryLevelsModule {}
