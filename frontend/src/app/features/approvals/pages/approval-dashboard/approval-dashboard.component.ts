import { Component, OnInit } from '@angular/core';

import { ApprovalRecord } from '../../approval.model';
import { ApprovalService } from '../../approval.service';

@Component({
  selector: 'app-approval-dashboard',
  template: `
    <app-page-header
      title="Workflow Approvals"
      subtitle="Central queue for vendor, product, order, and payment approvals."
      actionLabel="Raise Approval"
      actionRoute="/admin/approvals/create">
    </app-page-header>

    <div class="row g-3 mb-3">
      <div class="col-md-3" *ngFor="let stat of stats">
        <div class="card admin-card">
          <div class="card-body">
            <div class="text-muted small">{{ stat.label }}</div>
            <div class="fs-4 fw-semibold">{{ stat.value }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="card admin-card">
      <div class="card-body">
        <div class="table-responsive">
          <table class="table align-middle">
            <thead>
              <tr>
                <th>Approval Code</th>
                <th>Entity</th>
                <th>Level</th>
                <th>Requested By</th>
                <th>Status</th>
                <th>Updated</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let approval of approvals">
                <td>{{ approval.approvalCode }}</td>
                <td>{{ approval.entityType | titlecase }} · {{ approval.entityCode }}</td>
                <td>{{ approval.approvalLevel }}</td>
                <td>{{ approval.requestedBy }}</td>
                <td><span class="badge bg-warning-subtle text-warning">{{ approval.approvalStatus }}</span></td>
                <td>{{ approval.updatedAt || approval.createdAt | date: 'medium' }}</td>
                <td class="text-end">
                  <a class="btn btn-sm btn-outline-dark me-2" [routerLink]="['/admin/approvals/details', approval.id]">Details</a>
                  <a class="btn btn-sm btn-outline-primary" [routerLink]="['/admin/approvals/edit', approval.id]">Edit</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class ApprovalDashboardComponent implements OnInit {
  approvals: ApprovalRecord[] = [];
  stats = [
    { label: 'Pending', value: 0 },
    { label: 'Under Review', value: 0 },
    { label: 'Approved', value: 0 },
    { label: 'Payment Checks', value: 0 }
  ];

  constructor(private approvalService: ApprovalService) {}

  ngOnInit(): void {
    this.approvalService.getApprovals().subscribe((items) => {
      this.approvals = items;
      this.stats = [
        { label: 'Pending', value: items.filter((item) => item.approvalStatus === 'PENDING').length },
        { label: 'Under Review', value: items.filter((item) => item.approvalStatus === 'UNDER_REVIEW').length },
        { label: 'Approved', value: items.filter((item) => item.approvalStatus === 'APPROVED').length },
        { label: 'Payment Checks', value: items.filter((item) => item.entityType === 'payment').length }
      ];
    });
  }
}
