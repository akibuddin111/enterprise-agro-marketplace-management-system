import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CartDetailsComponent } from './pages/cart-details/cart-details.component';
import { CartFormComponent } from './pages/cart-form/cart-form.component';
import { CartListComponent } from './pages/cart-list/cart-list.component';
import { ShoppingCartComponent } from './pages/shopping-cart/shopping-cart.component';

const routes: Routes = [
  { path: '', redirectTo: 'shopping-cart', pathMatch: 'full' },
  { path: 'list', component: CartListComponent },
  { path: 'create', component: CartFormComponent },
  { path: 'edit/:id', component: CartFormComponent },
  { path: 'details/:id', component: CartDetailsComponent },
  { path: 'shopping-cart', component: ShoppingCartComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CartsRoutingModule {}
