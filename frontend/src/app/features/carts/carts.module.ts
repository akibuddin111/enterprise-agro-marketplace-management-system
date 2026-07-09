import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { CartDetailsComponent } from './pages/cart-details/cart-details.component';
import { CartFormComponent } from './pages/cart-form/cart-form.component';
import { CartListComponent } from './pages/cart-list/cart-list.component';
import { ShoppingCartComponent } from './pages/shopping-cart/shopping-cart.component';
import { CartsRoutingModule } from './carts-routing.module';

@NgModule({
  declarations: [CartListComponent, CartDetailsComponent, CartFormComponent, ShoppingCartComponent],
  imports: [SharedModule, CartsRoutingModule]
})
export class CartsModule {}
