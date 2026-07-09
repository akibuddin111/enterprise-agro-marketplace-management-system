import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ApprovalQueueComponent } from './pages/approval-queue/approval-queue.component';
import { DocumentReviewComponent } from './pages/document-review/document-review.component';
import { VendorDetailsComponent } from './pages/vendor-details/vendor-details.component';
import { VendorFormComponent } from './pages/vendor-form/vendor-form.component';
import { VendorListComponent } from './pages/vendor-list/vendor-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: VendorListComponent },
  { path: 'create', component: VendorFormComponent },
  { path: 'edit/:id', component: VendorFormComponent },
  { path: 'details/:id', component: VendorDetailsComponent },
  { path: 'approval-queue', component: ApprovalQueueComponent },
  { path: 'document-review', component: DocumentReviewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VendorsRoutingModule {}
