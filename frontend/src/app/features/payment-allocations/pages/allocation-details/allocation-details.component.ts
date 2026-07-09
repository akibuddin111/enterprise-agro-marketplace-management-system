import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { PaymentAllocationRecord } from '../../payment-allocation.model';
import { PaymentAllocationService } from '../../payment-allocation.service';

@Component({
  selector: 'app-allocation-details',
  template: `
    <app-page-header
      title="Allocation Details"
      subtitle="Inspect allocation posting state, linked payment, and invoice settlement context.">
    </app-page-header>

    <div class="card admin-card" *ngIf="allocation">
      <div class="card-body">
        <dl class="row mb-0">
          <dt class="col-sm-3">Allocation Code</dt>
          <dd class="col-sm-9">{{ allocation.allocationCode }}</dd>
          <dt class="col-sm-3">Payment</dt>
          <dd class="col-sm-9">{{ allocation.paymentCode || allocation.paymentId }}</dd>
          <dt class="col-sm-3">Invoice</dt>
          <dd class="col-sm-9">{{ allocation.invoiceCode || allocation.invoiceId }}</dd>
          <dt class="col-sm-3">Company</dt>
          <dd class="col-sm-9">{{ allocation.companyName }}</dd>
          <dt class="col-sm-3">Allocated Amount</dt>
          <dd class="col-sm-9">{{ allocation.allocatedAmount | number: '1.0-2' }}</dd>
          <dt class="col-sm-3">Status</dt>
          <dd class="col-sm-9">{{ allocation.allocationStatus }}</dd>
          <dt class="col-sm-3">Remarks</dt>
          <dd class="col-sm-9">{{ allocation.remarks || 'No remarks provided.' }}</dd>
        </dl>
      </div>
    </div>
  `
})
export class AllocationDetailsComponent implements OnInit {
  allocation?: PaymentAllocationRecord;

  constructor(private route: ActivatedRoute, private allocationService: PaymentAllocationService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.allocationService.getAllocationById(id).subscribe((item) => (this.allocation = item));
    }
  }
}
