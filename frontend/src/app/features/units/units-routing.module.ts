import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UnitFormComponent } from './pages/unit-form/unit-form.component';
import { UnitListComponent } from './pages/unit-list/unit-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: UnitListComponent },
  { path: 'create', component: UnitFormComponent },
  { path: 'edit/:id', component: UnitFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UnitsRoutingModule {}
