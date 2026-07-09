import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ProductAttributesRoutingModule } from './product-attributes-routing.module';
import { ProductAttributeFormComponent } from './pages/product-attribute-form/product-attribute-form.component';
import { ProductAttributeListComponent } from './pages/product-attribute-list/product-attribute-list.component';

@NgModule({
  declarations: [ProductAttributeListComponent, ProductAttributeFormComponent],
  imports: [SharedModule, ProductAttributesRoutingModule]
})
export class ProductAttributesModule {}
