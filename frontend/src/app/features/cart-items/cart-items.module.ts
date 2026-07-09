import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { CartItemFormComponent } from './pages/cart-item-form/cart-item-form.component';
import { CartItemListComponent } from './pages/cart-item-list/cart-item-list.component';
import { CartItemsRoutingModule } from './cart-items-routing.module';

@NgModule({
  declarations: [CartItemListComponent, CartItemFormComponent],
  imports: [SharedModule, CartItemsRoutingModule]
})
export class CartItemsModule {}
