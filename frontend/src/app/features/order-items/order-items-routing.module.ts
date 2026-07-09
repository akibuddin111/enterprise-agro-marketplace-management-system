import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OrderItemFormComponent } from './pages/order-item-form/order-item-form.component';
import { OrderItemListComponent } from './pages/order-item-list/order-item-list.component';

const routes: Routes = [
  { path: 'list/:orderId', component: OrderItemListComponent },
  { path: 'create/:orderId', component: OrderItemFormComponent },
  { path: 'edit/:id', component: OrderItemFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderItemsRoutingModule {}
