import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ApprovalDashboardComponent } from './pages/approval-dashboard/approval-dashboard.component';
import { ApprovalDetailsComponent } from './pages/approval-details/approval-details.component';
import { ApprovalFormComponent } from './pages/approval-form/approval-form.component';
import { ApprovalsRoutingModule } from './approvals-routing.module';

@NgModule({
  declarations: [ApprovalDashboardComponent, ApprovalDetailsComponent, ApprovalFormComponent],
  imports: [SharedModule, ApprovalsRoutingModule]
})
export class ApprovalsModule {}
