import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { VariantFormComponent } from './pages/variant-form/variant-form.component';
import { VariantListComponent } from './pages/variant-list/variant-list.component';
import { ProductVariantsRoutingModule } from './product-variants-routing.module';

@NgModule({
  declarations: [VariantListComponent, VariantFormComponent],
  imports: [SharedModule, ProductVariantsRoutingModule]
})
export class ProductVariantsModule {}
