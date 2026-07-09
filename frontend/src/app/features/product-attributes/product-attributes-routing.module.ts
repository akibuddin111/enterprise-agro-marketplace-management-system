import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProductAttributeFormComponent } from './pages/product-attribute-form/product-attribute-form.component';
import { ProductAttributeListComponent } from './pages/product-attribute-list/product-attribute-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: ProductAttributeListComponent },
  { path: 'create', component: ProductAttributeFormComponent },
  { path: 'edit/:id', component: ProductAttributeFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductAttributesRoutingModule {}
