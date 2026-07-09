import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { OrderItemFormComponent } from './pages/order-item-form/order-item-form.component';
import { OrderItemListComponent } from './pages/order-item-list/order-item-list.component';
import { OrderItemsRoutingModule } from './order-items-routing.module';

@NgModule({
  declarations: [OrderItemListComponent, OrderItemFormComponent],
  imports: [SharedModule, OrderItemsRoutingModule]
})
export class OrderItemsModule {}
