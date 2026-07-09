import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { PaymentDetailsComponent } from './pages/payment-details/payment-details.component';
import { PaymentFormComponent } from './pages/payment-form/payment-form.component';
import { PaymentListComponent } from './pages/payment-list/payment-list.component';
import { PaymentReceiptComponent } from './pages/payment-receipt/payment-receipt.component';
import { PaymentVerificationComponent } from './pages/payment-verification/payment-verification.component';
import { PaymentMethodsListComponent } from './pages/payment-methods-list/payment-methods-list.component';
import { PaymentsRoutingModule } from './payments-routing.module';
import { SimplePaymentService } from './simple-payment.service';

@NgModule({
  declarations: [PaymentListComponent, PaymentDetailsComponent, PaymentFormComponent, PaymentReceiptComponent, PaymentVerificationComponent, PaymentMethodsListComponent],
  imports: [SharedModule, PaymentsRoutingModule],
  providers: [SimplePaymentService]
})
export class PaymentsModule {}
