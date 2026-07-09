import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OrderDetailsComponent } from './pages/order-details/order-details.component';
import { OrderFormComponent } from './pages/order-form/order-form.component';
import { OrderListComponent } from './pages/order-list/order-list.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: OrderListComponent },
  { path: 'tracking', component: OrderListComponent }, // Reuse list component for tracking
  { path: 'history', component: OrderListComponent },  // Reuse list component for history
  { path: 'create', component: OrderFormComponent },
  { path: 'edit/:id', component: OrderFormComponent },
  { path: 'details/:id', component: OrderDetailsComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: '**', redirectTo: 'list' } // Fallback for any undefined routes
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrdersRoutingModule {}
