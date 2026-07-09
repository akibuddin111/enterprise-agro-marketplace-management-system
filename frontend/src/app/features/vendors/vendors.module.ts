import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ApprovalQueueComponent } from './pages/approval-queue/approval-queue.component';
import { DocumentReviewComponent } from './pages/document-review/document-review.component';
import { VendorDetailsComponent } from './pages/vendor-details/vendor-details.component';
import { VendorFormComponent } from './pages/vendor-form/vendor-form.component';
import { VendorListComponent } from './pages/vendor-list/vendor-list.component';
import { VendorsRoutingModule } from './vendors-routing.module';

@NgModule({
  declarations: [
    VendorListComponent,
    VendorDetailsComponent,
    VendorFormComponent,
    ApprovalQueueComponent,
    DocumentReviewComponent
  ],
  imports: [SharedModule, VendorsRoutingModule]
})
export class VendorsModule {}
