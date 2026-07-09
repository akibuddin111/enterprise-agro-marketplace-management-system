import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { OrderDetailsComponent } from './pages/order-details/order-details.component';
import { OrderFormComponent } from './pages/order-form/order-form.component';
import { OrderListComponent } from './pages/order-list/order-list.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrdersRoutingModule } from './orders-routing.module';

@NgModule({
  declarations: [OrderListComponent, OrderDetailsComponent, OrderFormComponent, CheckoutComponent],
  imports: [SharedModule, OrdersRoutingModule]
})
export class OrdersModule {}
