import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { CompanyService } from '../../../companies/company.service';
import { InvoiceService } from '../../../invoices/invoice.service';
import { VendorService } from '../../../vendors/vendor.service';
import { PaymentMethodOption, PaymentRecord } from '../../payment.model';
import { PaymentService } from '../../payment.service';

@Component({
  selector: 'app-payment-form',
  template: `
    <app-page-header
      [title]="isEditMode ? 'Edit Payment' : 'Record Payment'"
      subtitle="Maintain invoice-linked collections while keeping verification and settlement lifecycle separate.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Payment Code</label>
              <input class="form-control" [(ngModel)]="payment.paymentCode" name="paymentCode" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Invoice</label>
              <select class="form-select" [(ngModel)]="payment.invoiceId" name="invoiceId">
                <option [ngValue]="undefined">Select invoice</option>
                <option *ngFor="let invoice of invoices" [ngValue]="invoice.id">{{ invoice.invoiceCode }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Buyer Company</label>
              <select class="form-select" [(ngModel)]="payment.companyId" name="companyId">
                <option [ngValue]="undefined">Select company</option>
                <option *ngFor="let company of companies" [ngValue]="company.id">{{ company.companyName }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Payment Method</label>
              <select class="form-select" [(ngModel)]="payment.paymentMethodId" name="paymentMethodId">
                <option [ngValue]="undefined">Select method</option>
                <option *ngFor="let method of paymentMethods" [ngValue]="method.id">{{ method.name }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Amount</label>
              <input class="form-control" type="number" [(ngModel)]="payment.amount" name="amount" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Payment Date</label>
              <input class="form-control" type="date" [(ngModel)]="payment.paymentDate" name="paymentDate" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="payment.status" name="status">
                <option value="UNPAID">UNPAID</option>
                <option value="PARTIALLY_PAID">PARTIALLY_PAID</option>
                <option value="PAID">PAID</option>
                <option value="FAILED">FAILED</option>
                <option value="REFUNDED">REFUNDED</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Reference Number</label>
              <input class="form-control" [(ngModel)]="payment.referenceNumber" name="referenceNumber" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Verification Status</label>
              <select class="form-select" [(ngModel)]="payment.verificationStatus" name="verificationStatus">
                <option value="PENDING">PENDING</option>
                <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                <option value="VERIFIED">VERIFIED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
            </div>
            <div class="col-12">
              <label class="form-label">Notes</label>
              <textarea class="form-control" rows="3" [(ngModel)]="payment.notes" name="notes"></textarea>
            </div>
          </div>
        </form>

        <app-form-actions (save)="save()" (reset)="reset()" (cancel)="cancel()"></app-form-actions>
      </div>
    </div>
  `
})
export class PaymentFormComponent implements OnInit {
  payment: PaymentRecord = this.createDefaultPayment();
  isEditMode = false;
  private paymentId?: number;

  invoices: Array<{ id?: number; invoiceCode: string }> = [];
  companies: Array<{ id?: number; companyName: string }> = [];
  vendors: Array<{ id?: number; vendorName: string }> = [];
  paymentMethods: PaymentMethodOption[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private paymentService: PaymentService,
    private invoiceService: InvoiceService,
    private companyService: CompanyService,
    private vendorService: VendorService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.invoiceService.getInvoices().subscribe((items) => (this.invoices = items));
    this.companyService.getCompanies().subscribe((items) => (this.companies = items));
    this.vendorService.getVendors().subscribe((items) => (this.vendors = items));
    this.paymentService.getPaymentMethods().subscribe((items) => (this.paymentMethods = items));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.paymentId = id;
      this.paymentService.getPaymentById(id).subscribe((payment) => {
        if (payment) {
          this.payment = { ...payment };
        }
      });
    }
  }

  save(): void {
    this.payment.invoiceCode = this.invoices.find((item) => item.id === this.payment.invoiceId)?.invoiceCode;
    this.payment.companyName = this.companies.find((item) => item.id === this.payment.companyId)?.companyName;
    this.payment.vendorName = this.vendors.find((item) => item.id === this.payment.vendorId)?.vendorName;
    this.payment.paymentMethodName = this.paymentMethods.find((item) => item.id === this.payment.paymentMethodId)?.name;

    const request$ = this.isEditMode && this.paymentId
      ? this.paymentService.updatePayment(this.paymentId, this.payment)
      : this.paymentService.createPayment(this.payment);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Payment updated successfully.' : 'Payment recorded successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/payments/list']));
      },
      error: () => this.alertService.error('Unable to save payment. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.paymentId) {
      this.paymentService.getPaymentById(this.paymentId).subscribe((payment) => {
        this.payment = payment ? { ...payment } : this.createDefaultPayment();
      });
      return;
    }

    this.payment = this.createDefaultPayment();
  }

  cancel(): void {
    this.router.navigate(['/admin/payments/list']);
  }

  private createDefaultPayment(): PaymentRecord {
    return {
      paymentCode: '',
      amount: 0,
      paymentDate: '',
      verificationStatus: 'PENDING',
      status: 'UNPAID',
      notes: ''
    };
  }
}
