import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { InvoiceItemFormComponent } from './pages/invoice-item-form/invoice-item-form.component';
import { InvoiceItemListComponent } from './pages/invoice-item-list/invoice-item-list.component';
import { InvoiceItemsRoutingModule } from './invoice-items-routing.module';

@NgModule({
  declarations: [InvoiceItemListComponent, InvoiceItemFormComponent],
  imports: [SharedModule, InvoiceItemsRoutingModule]
})
export class InvoiceItemsModule {}
