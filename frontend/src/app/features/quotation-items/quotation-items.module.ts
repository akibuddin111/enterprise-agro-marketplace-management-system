import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { QuotationItemFormComponent } from './pages/quotation-item-form/quotation-item-form.component';
import { QuotationItemListComponent } from './pages/quotation-item-list/quotation-item-list.component';
import { QuotationItemsRoutingModule } from './quotation-items-routing.module';

@NgModule({
  declarations: [QuotationItemListComponent, QuotationItemFormComponent],
  imports: [SharedModule, QuotationItemsRoutingModule]
})
export class QuotationItemsModule {}
