import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { PaymentRecord } from '../../payment.model';
import { PaymentService } from '../../payment.service';

@Component({
  selector: 'app-payment-details',
  template: `
    <app-page-header
      title="Payment Details"
      subtitle="Review payment verification evidence, invoice linkage, and settlement notes.">
    </app-page-header>

    <div class="row g-4" *ngIf="payment">
      <div class="col-lg-8">
        <div class="card admin-card h-100">
          <div class="card-body">
            <dl class="row mb-0">
              <dt class="col-sm-3">Payment Code</dt>
              <dd class="col-sm-9">{{ payment.paymentCode }}</dd>
              <dt class="col-sm-3">Invoice</dt>
              <dd class="col-sm-9">{{ payment.invoiceCode || payment.invoiceId }}</dd>
              <dt class="col-sm-3">Buyer Company</dt>
              <dd class="col-sm-9">{{ payment.companyName || payment.companyId }}</dd>
              <dt class="col-sm-3">Vendor</dt>
              <dd class="col-sm-9">{{ payment.vendorName || payment.vendorId }}</dd>
              <dt class="col-sm-3">Method</dt>
              <dd class="col-sm-9">{{ payment.paymentMethodName }}</dd>
              <dt class="col-sm-3">Amount</dt>
              <dd class="col-sm-9">{{ payment.amount | number: '1.0-2' }}</dd>
              <dt class="col-sm-3">Verification Status</dt>
              <dd class="col-sm-9">{{ payment.verificationStatus }}</dd>
              <dt class="col-sm-3">Payment Status</dt>
              <dd class="col-sm-9">{{ payment.status }}</dd>
              <dt class="col-sm-3">Reference Number</dt>
              <dd class="col-sm-9">{{ payment.referenceNumber || 'N/A' }}</dd>
              <dt class="col-sm-3">Verified By</dt>
              <dd class="col-sm-9">{{ payment.verifiedBy || 'Awaiting finance verification' }}</dd>
              <dt class="col-sm-3">Notes</dt>
              <dd class="col-sm-9">{{ payment.notes || 'No notes provided.' }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card admin-card h-100">
          <div class="card-body">
            <h6 class="mb-3">Payment Actions</h6>
            <div class="d-grid gap-2">
              <a class="btn btn-outline-primary" [routerLink]="['/admin/invoices/details', payment.invoiceId]">View Linked Invoice</a>
              <a class="btn btn-outline-dark" [routerLink]="['/admin/payments', payment.id, 'receipt']">Print Receipt</a>
              <button
                type="button"
                class="btn btn-outline-secondary"
                [disabled]="payment.verificationStatus === 'VERIFIED'"
                (click)="markVerified()">
                Mark as Verified
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PaymentDetailsComponent implements OnInit {
  payment?: PaymentRecord;

  constructor(private route: ActivatedRoute, private paymentService: PaymentService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.paymentService.getPaymentById(id).subscribe((payment) => (this.payment = payment));
    }
  }

  markVerified(): void {
    if (!this.payment) {
      return;
    }

    this.payment = {
      ...this.payment,
      verificationStatus: 'VERIFIED',
      verifiedBy: 'Finance Admin',
      verifiedAt: new Date().toISOString()
    };
  }
}
