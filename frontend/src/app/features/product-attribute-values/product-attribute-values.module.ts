import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ProductAttributeValueFormComponent } from './pages/product-attribute-value-form/product-attribute-value-form.component';
import { ProductAttributeValueListComponent } from './pages/product-attribute-value-list/product-attribute-value-list.component';
import { ProductAttributeValuesRoutingModule } from './product-attribute-values-routing.module';

@NgModule({
  declarations: [ProductAttributeValueListComponent, ProductAttributeValueFormComponent],
  imports: [SharedModule, ProductAttributeValuesRoutingModule]
})
export class ProductAttributeValuesModule {}
