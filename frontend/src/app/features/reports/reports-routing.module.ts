import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ReportDetailsComponent } from './pages/report-details/report-details.component';
import { ReportsDashboardComponent } from './pages/reports-dashboard/reports-dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: ReportsDashboardComponent },
  { path: 'details/:slug', component: ReportDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule {}
