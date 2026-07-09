import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WarehouseDetailsComponent } from './pages/warehouse-details/warehouse-details.component';
import { WarehouseFormComponent } from './pages/warehouse-form/warehouse-form.component';
import { WarehouseListComponent } from './pages/warehouse-list/warehouse-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: WarehouseListComponent },
  { path: 'create', component: WarehouseFormComponent },
  { path: 'edit/:id', component: WarehouseFormComponent },
  { path: 'details/:id', component: WarehouseDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WarehousesRoutingModule {}
