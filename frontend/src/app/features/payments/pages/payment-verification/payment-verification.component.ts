import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PaymentRecord } from '../../payment.model';
import { PaymentService } from '../../payment.service';

@Component({
  selector: 'app-payment-verification',
  template: `
    <div class="page-header">
      <h1>Payment Verification</h1>
      <p class="text-muted">Review and verify pending payments from buyers</p>
    </div>

    <!-- Verification Stats -->
    <div class="row mb-4">
      <div class="col-md-3">
        <div class="card stats-card bg-warning">
          <div class="card-body text-center">
            <h3>{{ verificationStats.totalPending }}</h3>
            <p class="mb-0">Pending Verification</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stats-card bg-success">
          <div class="card-body text-center">
            <h3>{{ verificationStats.totalVerified }}</h3>
            <p class="mb-0">Verified Payments</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stats-card bg-danger">
          <div class="card-body text-center">
            <h3>{{ verificationStats.totalRejected }}</h3>
            <p class="mb-0">Rejected Payments</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stats-card bg-info">
          <div class="card-body text-center">
            <h3>{{ verificationStats.totalPayments }}</h3>
            <p class="mb-0">Total Payments</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Pending Payments Table -->
    <div class="card admin-card">
      <div class="card-header">
        <h5 class="mb-0">Pending Payments</h5>
      </div>
      <div class="card-body">
        <div *ngIf="loading" class="text-center py-4">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-2">Loading pending payments...</p>
        </div>

        <div *ngIf="!loading && pendingPayments.length === 0" class="alert alert-info">
          <strong>No pending payments</strong>
          <p class="mb-0">All payments have been processed.</p>
        </div>

        <div class="table-responsive" *ngIf="!loading && pendingPayments.length > 0">
          <table class="table align-middle">
            <thead>
              <tr>
                <th>Payment Code</th>
                <th>Invoice</th>
                <th>Buyer Company</th>
                <th>Method</th>
                <th>Amount</th>
                <th>Reference</th>
                <th>Payment Date</th>
                <th>Notes</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let payment of pendingPayments">
                <td><strong>{{ payment.paymentCode }}</strong></td>
                <td>{{ payment.invoiceCode || payment.invoiceId }}</td>
                <td>{{ payment.companyName || payment.companyId }}</td>
                <td>{{ payment.paymentMethodName }}</td>
                <td><strong>৳{{ payment.amount | number: '1.0-2' }}</strong></td>
                <td>{{ payment.referenceNumber || 'N/A' }}</td>
                <td>{{ payment.paymentDate | date: 'mediumDate' }}</td>
                <td>{{ payment.notes || '-' }}</td>
                <td class="text-end">
                  <button
                    class="btn btn-sm btn-success me-2"
                    (click)="verifyPayment(payment)"
                    [disabled]="processing">
                    <i class="bi bi-check-circle"></i> Verify
                  </button>
                  <button
                    class="btn btn-sm btn-danger"
                    (click)="rejectPayment(payment)"
                    [disabled]="processing">
                    <i class="bi bi-x-circle"></i> Reject
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Verification Modal -->
    <div class="modal fade" tabindex="-1" [ngClass]="{'show': showVerifyModal}" style="display: none;" *ngIf="selectedPayment">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Verify Payment</h5>
            <button type="button" class="btn-close" (click)="closeVerifyModal()" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="alert alert-info">
              <strong>Payment Details:</strong><br>
              Code: {{ selectedPayment.paymentCode }}<br>
              Amount: ৳{{ selectedPayment.amount | number: '1.0-2' }}<br>
              Method: {{ selectedPayment.paymentMethodName }}<br>
              Reference: {{ selectedPayment.referenceNumber || 'N/A' }}
            </div>

            <div class="mb-3">
              <label for="verifyNotes" class="form-label">Verification Notes (Optional)</label>
              <textarea
                class="form-control"
                id="verifyNotes"
                [(ngModel)]="verifyNotes"
                rows="3"
                placeholder="Add any notes about this verification"></textarea>
            </div>

            <div class="mb-3">
              <label for="verifiedBy" class="form-label">Verified By</label>
              <input
                type="text"
                class="form-control"
                id="verifiedBy"
                [(ngModel)]="verifiedBy"
                placeholder="Your name">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="closeVerifyModal()">Cancel</button>
            <button
              type="button"
              class="btn btn-success"
              [disabled]="processing || !verifiedBy"
              (click)="confirmVerification()">
              <span *ngIf="processing">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </span>
              <span *ngIf="!processing">Confirm Verification</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Rejection Modal -->
    <div class="modal fade" tabindex="-1" [ngClass]="{'show': showRejectModal}" style="display: none;" *ngIf="selectedPayment">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Reject Payment</h5>
            <button type="button" class="btn-close" (click)="closeRejectModal()" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="alert alert-danger">
              <strong>Warning:</strong> You are about to reject this payment.<br>
              Code: {{ selectedPayment.paymentCode }}<br>
              Amount: ৳{{ selectedPayment.amount | number: '1.0-2' }}
            </div>

            <div class="mb-3">
              <label for="rejectReason" class="form-label">Rejection Reason *</label>
              <textarea
                class="form-control"
                id="rejectReason"
                [(ngModel)]="rejectReason"
                rows="3"
                required
                placeholder="Please provide a reason for rejection"></textarea>
            </div>

            <div class="mb-3">
              <label for="rejectedBy" class="form-label">Rejected By</label>
              <input
                type="text"
                class="form-control"
                id="rejectedBy"
                [(ngModel)]="rejectedBy"
                placeholder="Your name">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="closeRejectModal()">Cancel</button>
            <button
              type="button"
              class="btn btn-danger"
              [disabled]="processing || !rejectReason || !rejectedBy"
              (click)="confirmRejection()">
              <span *ngIf="processing">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </span>
              <span *ngIf="!processing">Confirm Rejection</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 2rem;
    }
    .stats-card {
      margin-bottom: 1rem;
    }
    .card {
      box-shadow: 0 0.125rem 0.25rem rgba(0,0,0,0.075);
      border: 1px solid rgba(0,0,0,0.125);
    }
    .modal.show {
      display: block !important;
    }
    .modal-backdrop.show {
      display: block !important;
    }
  `]
})
export class PaymentVerificationComponent implements OnInit {
  pendingPayments: PaymentRecord[] = [];
  verificationStats = {
    totalPending: 0,
    totalVerified: 0,
    totalRejected: 0,
    totalPayments: 0
  };

  loading = true;
  processing = false;

  // Verification modal state
  showVerifyModal = false;
  showRejectModal = false;
  selectedPayment?: PaymentRecord;
  verifyNotes = '';
  verifiedBy = '';
  rejectReason = '';
  rejectedBy = '';

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPendingPayments();
    this.loadVerificationStats();
  }

  loadPendingPayments(): void {
    this.loading = true;
    this.paymentService.getPendingPayments().subscribe({
      next: (payments) => {
        this.pendingPayments = payments || [];
        this.loading = false;
        console.log('Pending payments loaded:', this.pendingPayments.length);
      },
      error: (err) => {
        console.error('Error loading pending payments:', err);
        this.pendingPayments = [];
        this.loading = false;
      }
    });
  }

  loadVerificationStats(): void {
    this.paymentService.getVerificationStats().subscribe({
      next: (stats) => {
        this.verificationStats = stats;
        console.log('Verification stats loaded:', stats);
      },
      error: (err) => {
        console.error('Error loading verification stats:', err);
      }
    });
  }

  verifyPayment(payment: PaymentRecord): void {
    this.selectedPayment = payment;
    this.verifyNotes = '';
    this.verifiedBy = '';
    this.showVerifyModal = true;
  }

  rejectPayment(payment: PaymentRecord): void {
    this.selectedPayment = payment;
    this.rejectReason = '';
    this.rejectedBy = '';
    this.showRejectModal = true;
  }

  closeVerifyModal(): void {
    this.showVerifyModal = false;
    this.selectedPayment = undefined;
    this.verifyNotes = '';
    this.verifiedBy = '';
  }

  closeRejectModal(): void {
    this.showRejectModal = false;
    this.selectedPayment = undefined;
    this.rejectReason = '';
    this.rejectedBy = '';
  }

  confirmVerification(): void {
    if (!this.selectedPayment || !this.verifiedBy) {
      return;
    }

    this.processing = true;
    this.paymentService.verifyPayment(this.selectedPayment.id!, this.verifyNotes, this.verifiedBy).subscribe({
      next: () => {
        console.log('Payment verified successfully');
        this.processing = false;
        this.closeVerifyModal();
        this.loadPendingPayments();
        this.loadVerificationStats();
      },
      error: (err) => {
        console.error('Error verifying payment:', err);
        this.processing = false;
        alert('Failed to verify payment: ' + (err.error?.message || err.message || 'Unknown error'));
      }
    });
  }

  confirmRejection(): void {
    if (!this.selectedPayment || !this.rejectReason || !this.rejectedBy) {
      return;
    }

    this.processing = true;
    this.paymentService.rejectPayment(this.selectedPayment.id!, this.rejectReason, this.rejectedBy).subscribe({
      next: () => {
        console.log('Payment rejected successfully');
        this.processing = false;
        this.closeRejectModal();
        this.loadPendingPayments();
        this.loadVerificationStats();
      },
      error: (err) => {
        console.error('Error rejecting payment:', err);
        this.processing = false;
        alert('Failed to reject payment: ' + (err.error?.message || err.message || 'Unknown error'));
      }
    });
  }
}