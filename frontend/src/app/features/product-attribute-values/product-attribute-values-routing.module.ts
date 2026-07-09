import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProductAttributeValueFormComponent } from './pages/product-attribute-value-form/product-attribute-value-form.component';
import { ProductAttributeValueListComponent } from './pages/product-attribute-value-list/product-attribute-value-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: ProductAttributeValueListComponent },
  { path: 'create', component: ProductAttributeValueFormComponent },
  { path: 'edit/:id', component: ProductAttributeValueFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductAttributeValuesRoutingModule {}
