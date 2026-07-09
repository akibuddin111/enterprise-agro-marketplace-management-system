import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { QuotationDetailsComponent } from './pages/quotation-details/quotation-details.component';
import { QuotationFormComponent } from './pages/quotation-form/quotation-form.component';
import { QuotationListComponent } from './pages/quotation-list/quotation-list.component';
import { QuotationsRoutingModule } from './quotations-routing.module';

@NgModule({
  declarations: [QuotationListComponent, QuotationDetailsComponent, QuotationFormComponent],
  imports: [SharedModule, QuotationsRoutingModule]
})
export class QuotationsModule {}
