import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ApprovalDashboardComponent } from './pages/approval-dashboard/approval-dashboard.component';
import { ApprovalDetailsComponent } from './pages/approval-details/approval-details.component';
import { ApprovalFormComponent } from './pages/approval-form/approval-form.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: ApprovalDashboardComponent },
  { path: 'create', component: ApprovalFormComponent },
  { path: 'edit/:id', component: ApprovalFormComponent },
  { path: 'details/:id', component: ApprovalDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApprovalsRoutingModule {}
