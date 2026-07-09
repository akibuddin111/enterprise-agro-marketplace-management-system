import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { VariantFormComponent } from './pages/variant-form/variant-form.component';
import { VariantListComponent } from './pages/variant-list/variant-list.component';

const routes: Routes = [
  { path: 'list/:productId', component: VariantListComponent },
  { path: 'create/:productId', component: VariantFormComponent },
  { path: 'edit/:id', component: VariantFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductVariantsRoutingModule {}
