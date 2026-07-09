import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InventoryDashboardComponent } from './pages/inventory-dashboard/inventory-dashboard.component';
import { InventoryLevelDetailsComponent } from './pages/inventory-level-details/inventory-level-details.component';
import { InventoryLevelListComponent } from './pages/inventory-level-list/inventory-level-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: InventoryDashboardComponent },
  { path: 'list', component: InventoryLevelListComponent },
  { path: 'details/:id', component: InventoryLevelDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryLevelsRoutingModule {}
