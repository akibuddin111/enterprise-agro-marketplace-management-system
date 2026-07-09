import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InvoiceDetailsComponent } from './pages/invoice-details/invoice-details.component';
import { InvoiceFormComponent } from './pages/invoice-form/invoice-form.component';
import { InvoiceListComponent } from './pages/invoice-list/invoice-list.component';
import { InvoicePrintComponent } from './pages/invoice-print/invoice-print.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: InvoiceListComponent },
  { path: 'create', component: InvoiceFormComponent },
  { path: 'edit/:id', component: InvoiceFormComponent },
  { path: 'details/:id', component: InvoiceDetailsComponent },
  { path: ':id/print', component: InvoicePrintComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InvoicesRoutingModule {}
