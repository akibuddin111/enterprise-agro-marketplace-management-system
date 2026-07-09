import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { QuotationItemFormComponent } from './pages/quotation-item-form/quotation-item-form.component';
import { QuotationItemListComponent } from './pages/quotation-item-list/quotation-item-list.component';

const routes: Routes = [
  { path: 'list/:quotationId', component: QuotationItemListComponent },
  { path: 'create/:quotationId', component: QuotationItemFormComponent },
  { path: 'edit/:id', component: QuotationItemFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuotationItemsRoutingModule {}
