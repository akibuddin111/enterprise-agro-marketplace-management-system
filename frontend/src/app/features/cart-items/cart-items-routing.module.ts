import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CartItemFormComponent } from './pages/cart-item-form/cart-item-form.component';
import { CartItemListComponent } from './pages/cart-item-list/cart-item-list.component';

const routes: Routes = [
  { path: 'list/:cartId', component: CartItemListComponent },
  { path: 'create/:cartId', component: CartItemFormComponent },
  { path: 'edit/:id', component: CartItemFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CartItemsRoutingModule {}
