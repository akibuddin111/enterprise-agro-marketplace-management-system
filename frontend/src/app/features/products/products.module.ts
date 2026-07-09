import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { ProductDetailsComponent } from './pages/product-details/product-details.component';
import { ProductFormComponent } from './pages/product-form/product-form.component';
import { ProductListComponent } from './pages/product-list/product-list.component';
import { ProductApprovalsComponent } from './pages/product-approvals/product-approvals.component';
import { ProductsRoutingModule } from './products-routing.module';

@NgModule({
  declarations: [ProductListComponent, ProductDetailsComponent, ProductFormComponent, ProductApprovalsComponent],
  imports: [SharedModule, ProductsRoutingModule]
})
export class ProductsModule {}
