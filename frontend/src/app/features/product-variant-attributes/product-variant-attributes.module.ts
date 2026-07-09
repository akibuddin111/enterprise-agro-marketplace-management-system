import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ProductVariantAttributesRoutingModule } from './product-variant-attributes-routing.module';
import { VariantAttributeMappingComponent } from './pages/variant-attribute-mapping/variant-attribute-mapping.component';

@NgModule({
  declarations: [VariantAttributeMappingComponent],
  imports: [SharedModule, ProductVariantAttributesRoutingModule]
})
export class ProductVariantAttributesModule {}
