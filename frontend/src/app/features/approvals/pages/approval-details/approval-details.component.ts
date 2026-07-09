import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ApprovalRecord } from '../../approval.model';
import { ApprovalService } from '../../approval.service';

@Component({
  selector: 'app-approval-details',
  template: `
    <app-page-header
      title="Approval Details"
      subtitle="Inspect approval context, actors, remarks, and workflow state history snapshot.">
    </app-page-header>

    <div class="card admin-card" *ngIf="approval">
      <div class="card-body">
        <dl class="row mb-0">
          <dt class="col-sm-3">Approval Code</dt>
          <dd class="col-sm-9">{{ approval.approvalCode }}</dd>
          <dt class="col-sm-3">Entity</dt>
          <dd class="col-sm-9">{{ approval.entityType | titlecase }} · {{ approval.entityCode }}</dd>
          <dt class="col-sm-3">Level</dt>
          <dd class="col-sm-9">{{ approval.approvalLevel }}</dd>
          <dt class="col-sm-3">Requested By</dt>
          <dd class="col-sm-9">{{ approval.requestedBy }}</dd>
          <dt class="col-sm-3">Action By</dt>
          <dd class="col-sm-9">{{ approval.actionBy || 'Pending action' }}</dd>
          <dt class="col-sm-3">Status</dt>
          <dd class="col-sm-9">{{ approval.approvalStatus }}</dd>
          <dt class="col-sm-3">Remarks</dt>
          <dd class="col-sm-9">{{ approval.remarks || 'No remarks provided.' }}</dd>
        </dl>
      </div>
    </div>
  `
})
export class ApprovalDetailsComponent implements OnInit {
  approval?: ApprovalRecord;

  constructor(private route: ActivatedRoute, private approvalService: ApprovalService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.approvalService.getApprovalById(id).subscribe((item) => (this.approval = item));
    }
  }
}
