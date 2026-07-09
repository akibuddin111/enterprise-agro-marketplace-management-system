import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InvoiceItemFormComponent } from './pages/invoice-item-form/invoice-item-form.component';
import { InvoiceItemListComponent } from './pages/invoice-item-list/invoice-item-list.component';

const routes: Routes = [
  { path: 'list/:invoiceId', component: InvoiceItemListComponent },
  { path: 'create/:invoiceId', component: InvoiceItemFormComponent },
  { path: 'edit/:id', component: InvoiceItemFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InvoiceItemsRoutingModule {}
