import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { InvoiceDetailsComponent } from './pages/invoice-details/invoice-details.component';
import { InvoiceFormComponent } from './pages/invoice-form/invoice-form.component';
import { InvoiceListComponent } from './pages/invoice-list/invoice-list.component';
import { InvoicePrintComponent } from './pages/invoice-print/invoice-print.component';
import { InvoicesRoutingModule } from './invoices-routing.module';

@NgModule({
  declarations: [InvoiceListComponent, InvoiceDetailsComponent, InvoiceFormComponent, InvoicePrintComponent],
  imports: [SharedModule, InvoicesRoutingModule]
})
export class InvoicesModule {}
