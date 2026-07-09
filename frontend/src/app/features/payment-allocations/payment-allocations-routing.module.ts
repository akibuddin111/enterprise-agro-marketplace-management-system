import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AllocationDetailsComponent } from './pages/allocation-details/allocation-details.component';
import { AllocationFormComponent } from './pages/allocation-form/allocation-form.component';
import { AllocationListComponent } from './pages/allocation-list/allocation-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: AllocationListComponent },
  { path: 'create', component: AllocationFormComponent },
  { path: 'edit/:id', component: AllocationFormComponent },
  { path: 'details/:id', component: AllocationDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentAllocationsRoutingModule {}
