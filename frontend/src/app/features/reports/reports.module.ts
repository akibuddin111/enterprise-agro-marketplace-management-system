import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ReportDetailsComponent } from './pages/report-details/report-details.component';
import { ReportsDashboardComponent } from './pages/reports-dashboard/reports-dashboard.component';
import { ReportsRoutingModule } from './reports-routing.module';

@NgModule({
  declarations: [ReportsDashboardComponent, ReportDetailsComponent],
  imports: [SharedModule, ReportsRoutingModule]
})
export class ReportsModule {}
