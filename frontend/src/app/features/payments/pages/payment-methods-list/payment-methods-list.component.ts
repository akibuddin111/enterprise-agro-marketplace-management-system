import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentService } from '../../payment.service';
import { PaymentMethodOption } from '../../payment.model';

/**
 * Payment Methods List Component for Buyers
 * Shows available payment methods for making payments
 */
@Component({
  selector: 'app-payment-methods-list',
  template: `
    <app-page-header
      title="Payment Methods"
      subtitle="Available payment methods for your orders">
    </app-page-header>

    <div class="card">
      <div class="card-body">
        <!-- Loading State -->
        <div *ngIf="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-2">Loading payment methods...</p>
        </div>

        <!-- Error State -->
        <div *ngIf="error" class="alert alert-danger" role="alert">
          {{ error }}
        </div>

        <!-- Payment Methods List -->
        <div *ngIf="!loading && !error" class="row g-4">
          <div *ngIf="paymentMethods.length === 0" class="col-12">
            <div class="alert alert-info">
              <i class="bi bi-info-circle"></i>
              No payment methods available at the moment.
            </div>
          </div>

          <div *ngFor="let method of paymentMethods" class="col-md-6 col-lg-4">
            <div class="card h-100 payment-method-card">
              <div class="card-body">
                <div class="d-flex align-items-center mb-3">
                  <div class="payment-method-icon me-3">
                    <i [class]="getPaymentIcon(method.methodCode)"></i>
                  </div>
                  <div>
                    <h5 class="card-title mb-1">{{ method.name }}</h5>
                    <span class="badge" [ngClass]="method.status === 'ACTIVE' ? 'bg-success' : 'bg-secondary'">
                      {{ method.status }}
                    </span>
                  </div>
                </div>
                <p class="card-text text-muted">
                  {{ getPaymentDescription(method.methodCode) }}
                </p>
                <div *ngIf="method.status === 'ACTIVE'" class="mt-3">
                  <button class="btn btn-primary btn-sm" (click)="usePaymentMethod(method)">
                    <i class="bi bi-check-circle"></i> Use This Method
                  </button>
                </div>
                <div *ngIf="method.status !== 'ACTIVE'" class="mt-3">
                  <button class="btn btn-secondary btn-sm" disabled>
                    <i class="bi bi-x-circle"></i> Unavailable
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Info Section -->
    <div class="card mt-4">
      <div class="card-header">
        <h6 class="mb-0"><i class="bi bi-info-circle"></i> Payment Information</h6>
      </div>
      <div class="card-body">
        <div class="row">
          <div class="col-md-6">
            <h6>How to Make a Payment</h6>
            <ol>
              <li>Go to <strong>My Orders</strong> from the sidebar</li>
              <li>Select an order with <strong>UNPAID</strong> or <strong>PARTIALLY_PAID</strong> status</li>
              <li>Click <strong>View Details</strong></li>
              <li>Click the <strong>Make Payment</strong> button</li>
              <li>Select your preferred payment method</li>
              <li>Fill in payment details and submit</li>
            </ol>
          </div>
          <div class="col-md-6">
            <h6>Payment Methods Explained</h6>
            <ul>
              <li><strong>Bank Transfer:</strong> Direct transfer from your bank account</li>
              <li><strong>Mobile Banking:</strong> bKash, Nagad, Rocket, etc.</li>
              <li><strong>Cash:</strong> Physical cash payment</li>
              <li><strong>Check:</strong> Traditional check payment</li>
              <li><strong>Card:</strong> Credit or debit card payment</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .payment-method-card {
      border: 1px solid #dee2e6;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .payment-method-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .payment-method-icon {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.5rem;
    }
  `]
})
export class PaymentMethodsListComponent implements OnInit {
  paymentMethods: PaymentMethodOption[] = [];
  loading = true;
  error?: string;

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPaymentMethods();
  }

  loadPaymentMethods(): void {
    this.paymentService.getPaymentMethods().subscribe({
      next: (methods) => {
        this.paymentMethods = methods.filter((method) => method.status === 'ACTIVE');
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading payment methods:', err);
        this.error = 'Failed to load payment methods. Please try again later.';
        this.loading = false;
      }
    });
  }

  usePaymentMethod(method: PaymentMethodOption): void {
    alert(`You selected ${method.name}\n\nTo use this payment method:\n1. Go to My Orders\n2. Select an order\n3. Click Make Payment\n4. Choose this method from the dropdown`);
  }

  getPaymentIcon(methodCode: string): string {
    const iconMap: Record<string, string> = {
      'BANK_TRANSFER': 'bi bi-bank',
      'MOBILE_BANKING': 'bi bi-phone',
      'CASH': 'bi bi-cash',
      'CHECK': 'bi bi-receipt',
      'CARD': 'bi bi-credit-card',
      'OTHER': 'bi bi-wallet2'
    };
    return iconMap[methodCode] || 'bi bi-wallet2';
  }

  getPaymentDescription(methodCode: string): string {
    const descriptionMap: Record<string, string> = {
      'BANK_TRANSFER': 'Direct bank-to-bank transfer for secure payments',
      'MOBILE_BANKING': 'Pay using bKash, Nagad, Rocket or other mobile banking services',
      'CASH': 'Physical cash payment at our office or designated collection points',
      'CHECK': 'Pay by check/cheque drawn from your bank account',
      'CARD': 'Pay using credit or debit card (Visa, MasterCard, etc.)',
      'OTHER': 'Other payment methods as agreed upon'
    };
    return descriptionMap[methodCode] || 'Payment method for your orders';
  }
}