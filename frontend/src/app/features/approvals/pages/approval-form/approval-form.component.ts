import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ApprovalRecord } from '../../approval.model';
import { ApprovalService } from '../../approval.service';

@Component({
  selector: 'app-approval-form',
  template: `
    <app-page-header
      [title]="isEditMode ? 'Edit Approval' : 'Raise Approval'"
      subtitle="Register or update workflow approvals for vendor, product, order, and payment entities.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Approval Code</label>
              <input class="form-control" [(ngModel)]="approval.approvalCode" name="approvalCode" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Entity Type</label>
              <select class="form-select" [(ngModel)]="approval.entityType" name="entityType">
                <option value="vendor">vendor</option>
                <option value="product">product</option>
                <option value="order">order</option>
                <option value="payment">payment</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Entity ID</label>
              <input class="form-control" type="number" [(ngModel)]="approval.entityId" name="entityId" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Entity Code</label>
              <input class="form-control" [(ngModel)]="approval.entityCode" name="entityCode" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Requested By</label>
              <input class="form-control" [(ngModel)]="approval.requestedBy" name="requestedBy" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Approval Level</label>
              <input class="form-control" [(ngModel)]="approval.approvalLevel" name="approvalLevel" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="approval.approvalStatus" name="approvalStatus">
                <option value="PENDING">PENDING</option>
                <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                <option value="APPROVED">APPROVED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Action By</label>
              <input class="form-control" [(ngModel)]="approval.actionBy" name="actionBy" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Action At</label>
              <input class="form-control" type="datetime-local" [(ngModel)]="approval.actionAt" name="actionAt" />
            </div>
            <div class="col-12">
              <label class="form-label">Remarks</label>
              <textarea class="form-control" rows="3" [(ngModel)]="approval.remarks" name="remarks"></textarea>
            </div>
          </div>
        </form>

        <app-form-actions (save)="save()" (reset)="reset()" (cancel)="cancel()"></app-form-actions>
      </div>
    </div>
  `
})
export class ApprovalFormComponent implements OnInit {
  approval: ApprovalRecord = this.createDefaultApproval();
  isEditMode = false;
  private approvalId?: number;

  constructor(private route: ActivatedRoute, private router: Router, private approvalService: ApprovalService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.approvalId = id;
      this.approvalService.getApprovalById(id).subscribe((item) => {
        if (item) {
          this.approval = { ...item };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.approvalId
      ? this.approvalService.updateApproval(this.approvalId, this.approval)
      : this.approvalService.createApproval(this.approval);

    request$.subscribe(() => this.router.navigate(['/admin/approvals/dashboard']));
  }

  reset(): void {
    if (this.isEditMode && this.approvalId) {
      this.approvalService.getApprovalById(this.approvalId).subscribe((item) => {
        this.approval = item ? { ...item } : this.createDefaultApproval();
      });
      return;
    }

    this.approval = this.createDefaultApproval();
  }

  cancel(): void {
    this.router.navigate(['/admin/approvals/dashboard']);
  }

  private createDefaultApproval(): ApprovalRecord {
    return {
      approvalCode: '',
      entityType: 'vendor',
      entityId: 0,
      entityCode: '',
      requestedBy: '',
      approvalLevel: '',
      approvalStatus: 'PENDING',
      remarks: ''
    };
  }
}
