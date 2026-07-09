import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PaymentDetailsComponent } from './pages/payment-details/payment-details.component';
import { PaymentFormComponent } from './pages/payment-form/payment-form.component';
import { PaymentListComponent } from './pages/payment-list/payment-list.component';
import { PaymentReceiptComponent } from './pages/payment-receipt/payment-receipt.component';
import { PaymentVerificationComponent } from './pages/payment-verification/payment-verification.component';
import { PaymentMethodsListComponent } from './pages/payment-methods-list/payment-methods-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: PaymentListComponent },
  { path: 'create', component: PaymentFormComponent },
  { path: 'edit/:id', component: PaymentFormComponent },
  { path: 'details/:id', component: PaymentDetailsComponent },
  { path: ':id/receipt', component: PaymentReceiptComponent },
  { path: 'verification', component: PaymentVerificationComponent },
  { path: 'methods', component: PaymentMethodsListComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentsRoutingModule {}
