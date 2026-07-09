import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { FormActionsComponent } from './ui/form-actions/form-actions.component';
import { PageHeaderComponent } from './ui/page-header/page-header.component';
import { PaymentDialogComponent } from './components/payment-dialog/payment-dialog.component';
import { SimplePaymentDialogComponent } from './components/simple-payment-dialog/simple-payment-dialog.component';
import { DispatchDialogComponent } from './components/dispatch-dialog/dispatch-dialog.component';
import { DeliveryDialogComponent } from './components/delivery-dialog/delivery-dialog.component';
import { ReturnDialogComponent } from './components/return-dialog/return-dialog.component';

@NgModule({
  declarations: [
    FormActionsComponent,
    PageHeaderComponent,
    PaymentDialogComponent,
    SimplePaymentDialogComponent,
    DispatchDialogComponent,
    DeliveryDialogComponent,
    ReturnDialogComponent
  ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    FormActionsComponent,
    PageHeaderComponent,
    PaymentDialogComponent,
    SimplePaymentDialogComponent,
    DispatchDialogComponent,
    DeliveryDialogComponent,
    ReturnDialogComponent
  ]
})
export class SharedModule {}
