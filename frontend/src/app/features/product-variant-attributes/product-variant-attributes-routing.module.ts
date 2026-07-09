import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { VariantAttributeMappingComponent } from './pages/variant-attribute-mapping/variant-attribute-mapping.component';

const routes: Routes = [
  { path: 'map/:variantId', component: VariantAttributeMappingComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductVariantAttributesRoutingModule {}
