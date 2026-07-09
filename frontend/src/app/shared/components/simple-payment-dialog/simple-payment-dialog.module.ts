import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SimplePaymentDialogComponent } from './simple-payment-dialog.component';

@NgModule({
  declarations: [
    SimplePaymentDialogComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    SimplePaymentDialogComponent
  ]
})
export class SimplePaymentDialogModule { }