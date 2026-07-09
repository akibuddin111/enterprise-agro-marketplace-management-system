import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { QuotationDetailsComponent } from './pages/quotation-details/quotation-details.component';
import { QuotationFormComponent } from './pages/quotation-form/quotation-form.component';
import { QuotationListComponent } from './pages/quotation-list/quotation-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: QuotationListComponent },
  { path: 'create', component: QuotationFormComponent },
  { path: 'edit/:id', component: QuotationFormComponent },
  { path: 'details/:id', component: QuotationDetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuotationsRoutingModule {}
