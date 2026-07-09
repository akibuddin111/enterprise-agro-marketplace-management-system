import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { InvoiceService } from '../../../invoices/invoice.service';
import { PaymentService } from '../../../payments/payment.service';
import { PaymentAllocationRecord } from '../../payment-allocation.model';
import { PaymentAllocationService } from '../../payment-allocation.service';

@Component({
  selector: 'app-allocation-form',
  template: `
    <app-page-header
      [title]="isEditMode ? 'Edit Allocation' : 'Allocate Payment'"
      subtitle="Create or update settlement allocations independently from payment collection.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Allocation Code</label>
              <input class="form-control" [(ngModel)]="allocation.allocationCode" name="allocationCode" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Payment</label>
              <select class="form-select" [(ngModel)]="allocation.paymentId" name="paymentId">
                <option [ngValue]="undefined">Select payment</option>
                <option *ngFor="let payment of payments" [ngValue]="payment.id">{{ payment.paymentCode }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Invoice</label>
              <select class="form-select" [(ngModel)]="allocation.invoiceId" name="invoiceId">
                <option [ngValue]="undefined">Select invoice</option>
                <option *ngFor="let invoice of invoices" [ngValue]="invoice.id">{{ invoice.invoiceCode }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Allocated Amount</label>
              <input class="form-control" type="number" [(ngModel)]="allocation.allocatedAmount" name="allocatedAmount" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Allocation Date</label>
              <input class="form-control" type="date" [(ngModel)]="allocation.allocationDate" name="allocationDate" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="allocation.allocationStatus" name="allocationStatus">
                <option value="DRAFT">DRAFT</option>
                <option value="ALLOCATED">ALLOCATED</option>
                <option value="DISPUTED">DISPUTED</option>
                <option value="REVERSED">REVERSED</option>
              </select>
            </div>
            <div class="col-12">
              <label class="form-label">Remarks</label>
              <textarea class="form-control" rows="3" [(ngModel)]="allocation.remarks" name="remarks"></textarea>
            </div>
          </div>
        </form>

        <app-form-actions (save)="save()" (reset)="reset()" (cancel)="cancel()"></app-form-actions>
      </div>
    </div>
  `
})
export class AllocationFormComponent implements OnInit {
  allocation: PaymentAllocationRecord = this.createDefaultAllocation();
  isEditMode = false;
  private allocationId?: number;

  payments: Array<{ id?: number; paymentCode: string }> = [];
  invoices: Array<{ id?: number; invoiceCode: string; companyName?: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private allocationService: PaymentAllocationService,
    private paymentService: PaymentService,
    private invoiceService: InvoiceService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.paymentService.getPayments().subscribe((items) => (this.payments = items));
    this.invoiceService.getInvoices().subscribe((items) => (this.invoices = items));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.allocationId = id;
      this.allocationService.getAllocationById(id).subscribe((item) => {
        if (item) {
          this.allocation = { ...item };
        }
      });
    }
  }

  save(): void {
    this.allocation.paymentCode = this.payments.find((item) => item.id === this.allocation.paymentId)?.paymentCode;
    const invoice = this.invoices.find((item) => item.id === this.allocation.invoiceId);
    this.allocation.invoiceCode = invoice?.invoiceCode;
    this.allocation.companyName = invoice?.companyName;

    const request$ = this.isEditMode && this.allocationId
      ? this.allocationService.updateAllocation(this.allocationId, this.allocation)
      : this.allocationService.createAllocation(this.allocation);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Allocation updated successfully.' : 'Allocation created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/payment-allocations/list']));
      },
      error: () => this.alertService.error('Unable to save allocation. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.allocationId) {
      this.allocationService.getAllocationById(this.allocationId).subscribe((item) => {
        this.allocation = item ? { ...item } : this.createDefaultAllocation();
      });
      return;
    }

    this.allocation = this.createDefaultAllocation();
  }

  cancel(): void {
    this.router.navigate(['/admin/payment-allocations/list']);
  }

  private createDefaultAllocation(): PaymentAllocationRecord {
    return {
      allocationCode: '',
      allocatedAmount: 0,
      allocationDate: '',
      allocationStatus: 'DRAFT',
      remarks: ''
    };
  }
}
