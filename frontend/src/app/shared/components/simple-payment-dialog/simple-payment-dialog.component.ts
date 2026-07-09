import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SimplePaymentService } from '../../../features/payments/simple-payment.service';

/**
 * Simplified Payment Dialog Component
 *
 * A streamlined payment dialog that works with minimal dependencies
 * and provides multiple fallback mechanisms for payment recording.
 */
@Component({
  selector: 'app-simple-payment-dialog',
  template: `
    <div class="modal fade" tabindex="-1" [ngClass]="{'show': visible}" [style.display]="visible ? 'block' : 'none'">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="bi bi-credit-card"></i>
              {{ isOfflineMode ? 'Record Payment (Offline Mode)' : 'Record Payment' }}
            </h5>
            <button type="button" class="btn-close" (click)="close()" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <!-- Order/Invoice Info -->
            <div class="alert alert-info" *ngIf="orderCode || invoiceCode">
              <div class="d-flex align-items-center">
                <i class="bi bi-receipt fs-4 me-2"></i>
                <div>
                  <strong>{{ orderCode || invoiceCode }}</strong>
                  <div class="small">Total Due: ৳{{ dueTotal | number }}</div>
                </div>
              </div>
            </div>

            <!-- Offline Mode Indicator -->
            <div class="alert alert-warning" *ngIf="isOfflineMode">
              <i class="bi bi-exclamation-triangle"></i>
              <strong>Offline Mode:</strong> Payment will be recorded locally and synced later.
            </div>

            <form #paymentForm="ngForm" (ngSubmit)="submitPayment()">
              <!-- Payment Amount -->
              <div class="mb-3">
                <label for="amount" class="form-label">Payment Amount (৳)</label>
                <input
                  type="number"
                  class="form-control"
                  id="amount"
                  [(ngModel)]="amount"
                  [min]="0.01"
                  [step]="0.01"
                  [max]="maxAmount"
                  required
                  #amountInput="ngModel"
                  placeholder="Enter payment amount">
                <div class="form-text">
                  <small class="text-muted">Due: ৳{{ dueTotal | number }} | Maximum: ৳{{ maxAmount | number }}</small>
                </div>
                <div *ngIf="amountInput.invalid && amountInput.touched" class="text-danger small">
                  Please enter a valid amount between ৳0.01 and ৳{{ maxAmount | number }}
                </div>
              </div>

              <!-- Payment Method -->
              <div class="mb-3">
                <label for="paymentMethod" class="form-label">Payment Method</label>
                <select
                  class="form-select"
                  id="paymentMethod"
                  [(ngModel)]="paymentMethod"
                  [disabled]="loading"
                  required
                  #methodInput="ngModel">
                  <option value="">Select payment method</option>
                  <option *ngFor="let method of simplifiedPaymentMethods"
                          [value]="method.code">
                    {{ method.name }}
                  </option>
                </select>
                <div *ngIf="methodInput.invalid && methodInput.touched" class="text-danger small">
                  Please select a payment method
                </div>
              </div>

              <!-- Transaction ID -->
              <div class="mb-3">
                <label for="transactionId" class="form-label">Transaction ID / Reference (Optional)</label>
                <input
                  type="text"
                  class="form-control"
                  id="transactionId"
                  [(ngModel)]="transactionId"
                  placeholder="Bank reference, check number, or transaction ID">
                <div class="form-text">
                  <small class="text-muted">This helps us track and verify your payment</small>
                </div>
              </div>

              <!-- Notes -->
              <div class="mb-3">
                <label for="notes" class="form-label">Notes (Optional)</label>
                <textarea
                  class="form-control"
                  id="notes"
                  [(ngModel)]="notes"
                  rows="2"
                  placeholder="Any additional payment details"></textarea>
              </div>

              <!-- Payment Summary -->
              <div class="alert alert-secondary" *ngIf="amount > 0">
                <div class="d-flex justify-content-between">
                  <span>Current Due:</span>
                  <strong>৳{{ dueTotal | number }}</strong>
                </div>
                <div class="d-flex justify-content-between">
                  <span>Payment Amount:</span>
                  <strong class="text-success">-৳{{ amount | number }}</strong>
                </div>
                <hr>
                <div class="d-flex justify-content-between">
                  <span>Remaining Balance:</span>
                  <strong [class.text-success]="remainingAmount === 0"
                         [class.text-warning]="remainingAmount > 0">
                    ৳{{ remainingAmount | number }}
                  </strong>
                </div>
                <div *ngIf="remainingAmount === 0" class="mt-2 text-success">
                  <i class="bi bi-check-circle"></i> <strong>Full payment! Thank you!</strong>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close()" [disabled]="loading">
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-success"
              [disabled]="!paymentForm.form.valid || amount <= 0 || loading"
              (click)="submitPayment()">
              <span *ngIf="loading">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </span>
              <span *ngIf="!loading">
                <i class="bi bi-check-circle"></i> Record Payment
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal backdrop -->
    <div class="modal-backdrop fade" [ngClass]="{'show': visible}" [style.display]="visible ? 'block' : 'none'" (click)="close()"></div>
  `,
  styles: [`
    .modal {
      z-index: 1055;
    }
    .modal-dialog {
      z-index: 1056;
    }
  `]
})
export class SimplePaymentDialogComponent {
  @Input() orderId!: number;
  @Input() orderCode!: string;
  @Input() invoiceId!: number;
  @Input() invoiceCode!: string;
  @Input() dueTotal!: number;
  @Input() grandTotal!: number;
  @Input() paidTotal!: number;

  @Output() paymentRecorded = new EventEmitter<any>();

  visible = false;
  loading = false;
  isOfflineMode = false;
  amount = 0;
  maxAmount = 0;
  paymentMethod = '';
  transactionId = '';
  notes = '';
  remainingAmount = 0;

  simplifiedPaymentMethods = [
    { code: 'BANK_TRANSFER', name: 'Bank Transfer' },
    { code: 'MOBILE_BANKING', name: 'Mobile Banking (bKash, Nagad, etc.)' },
    { code: 'CASH', name: 'Cash' },
    { code: 'CHECK', name: 'Check/Cheque' },
    { code: 'CARD', name: 'Credit/Debit Card' },
    { code: 'OTHER', name: 'Other' }
  ];

  constructor(private simplePaymentService: SimplePaymentService) {}

  open(): void {
    console.log('Opening simplified payment dialog');
    this.visible = true;
    this.amount = this.dueTotal;
    this.maxAmount = this.dueTotal;
    this.calculateRemaining();
    this.isOfflineMode = false;
  }

  close(): void {
    this.visible = false;
    this.resetForm();
  }

  submitPayment(): void {
    if (this.amount <= 0 || !this.paymentMethod) {
      alert('Please fill in all required fields.');
      return;
    }

    this.loading = true;

    const paymentData = {
      orderId: this.orderId || this.invoiceId,
      orderCode: this.orderCode || this.invoiceCode,
      invoiceId: this.invoiceId,
      invoiceCode: this.invoiceCode,
      amount: this.amount,
      paymentMethod: this.paymentMethod,
      transactionId: this.transactionId,
      notes: this.notes
    };

    console.log('Submitting payment with simplified service:', paymentData);

    this.simplePaymentService.recordPayment(paymentData).subscribe({
      next: (response) => {
        console.log('Payment recorded successfully:', response);
        this.loading = false;
        this.isOfflineMode = response.method === 'offline';

        this.showSuccessMessage(response);
        this.close();
        this.paymentRecorded.emit(response);
      },
      error: (error) => {
        console.error('Payment recording failed:', error);
        this.loading = false;
        this.showErrorMessage(error);
      }
    });
  }

  private showSuccessMessage(response: any): void {
    const isOffline = response.method === 'offline';
    const message = isOffline
      ? `✅ Payment recorded successfully! (Offline Mode)\n\n` +
        `Amount: ৳${this.amount}\n` +
        `Payment Method: ${this.getPaymentMethodName(this.paymentMethod)}\n` +
        `Transaction ID: ${this.transactionId || 'N/A'}\n\n` +
        `Note: Payment will be synced when connection is restored.\n` +
        `You can continue with your order.`
      : `✅ Payment recorded successfully!\n\n` +
        `Amount: ৳${this.amount}\n` +
        `Payment Method: ${this.getPaymentMethodName(this.paymentMethod)}\n` +
        `Transaction ID: ${this.transactionId || 'N/A'}\n\n` +
        `Your payment is being processed and will be verified shortly.\n` +
        `You can track the payment status in your order details.`;

    alert(message);
  }

  private showErrorMessage(error: any): void {
    const errorMessage = error.error?.message || error.message || 'Unknown error occurred';
    alert(`❌ Failed to record payment.\n\n` +
      `Error: ${errorMessage}\n\n` +
      `Please try again or contact support if the problem persists.\n` +
      `You can also try again later when the connection is stable.`);
  }

  private calculateRemaining(): void {
    this.remainingAmount = Math.max(0, this.dueTotal - this.amount);
  }

  private resetForm(): void {
    this.amount = this.dueTotal;
    this.paymentMethod = '';
    this.transactionId = '';
    this.notes = '';
    this.loading = false;
    this.isOfflineMode = false;
  }

  private getPaymentMethodName(methodCode: string): string {
    const method = this.simplifiedPaymentMethods.find(m => m.code === methodCode);
    return method?.name || methodCode;
  }
}