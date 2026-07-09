import { Component, OnInit } from '@angular/core';

import { PaymentAllocationRecord } from '../../payment-allocation.model';
import { PaymentAllocationService } from '../../payment-allocation.service';

@Component({
  selector: 'app-allocation-list',
  template: `
    <app-page-header
      title="Payment Allocations"
      subtitle="View how collected payments are allocated across invoice balances and exceptions."
      actionLabel="Allocate Payment"
      actionRoute="/admin/payment-allocations/create">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <div class="table-responsive">
          <table class="table align-middle">
            <thead>
              <tr>
                <th>Allocation Code</th>
                <th>Payment</th>
                <th>Invoice</th>
                <th>Company</th>
                <th>Allocated Amount</th>
                <th>Status</th>
                <th>Allocation Date</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let allocation of allocations">
                <td>{{ allocation.allocationCode }}</td>
                <td>{{ allocation.paymentCode || allocation.paymentId }}</td>
                <td>{{ allocation.invoiceCode || allocation.invoiceId }}</td>
                <td>{{ allocation.companyName }}</td>
                <td>{{ allocation.allocatedAmount | number: '1.0-2' }}</td>
                <td><span class="badge bg-secondary-subtle text-secondary">{{ allocation.allocationStatus }}</span></td>
                <td>{{ allocation.allocationDate | date: 'mediumDate' }}</td>
                <td class="text-end">
                  <a class="btn btn-sm btn-outline-dark me-2" [routerLink]="['/admin/payment-allocations/details', allocation.id]">
                    Details
                  </a>
                  <a class="btn btn-sm btn-outline-primary" [routerLink]="['/admin/payment-allocations/edit', allocation.id]">
                    Edit
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class AllocationListComponent implements OnInit {
  allocations: PaymentAllocationRecord[] = [];

  constructor(private allocationService: PaymentAllocationService) {}

  ngOnInit(): void {
    this.allocationService.getAllocations().subscribe((items) => (this.allocations = items));
  }
}
