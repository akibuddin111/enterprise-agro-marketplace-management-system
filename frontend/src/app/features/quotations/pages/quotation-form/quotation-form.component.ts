import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { CompanyService } from '../../../companies/company.service';
import { QuotationRecord } from '../../quotation.model';
import { QuotationService } from '../../quotation.service';

@Component({
  selector: 'app-quotation-form',
  templateUrl: './quotation-form.component.html',
  styleUrls: ['./quotation-form.component.css']
})
export class QuotationFormComponent implements OnInit {
  quotation: QuotationRecord = this.createDefaultQuotation();
  isEditMode = false;
  private quotationId?: number;

  companies: Array<{ id?: number; companyName: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quotationService: QuotationService,
    private companyService: CompanyService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.companyService.getCompanies().subscribe((companies) => (this.companies = companies));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.quotationId = id;
      this.quotationService.getQuotationById(id).subscribe((quotation) => {
        if (quotation) {
          this.quotation = { ...quotation };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.quotationId
      ? this.quotationService.updateQuotation(this.quotationId, this.quotation)
      : this.quotationService.createQuotation(this.quotation);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Quotation updated successfully.' : 'Quotation created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/quotations/list']));
      },
      error: () => this.alertService.error('Unable to save quotation. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.quotationId) {
      this.quotationService.getQuotationById(this.quotationId).subscribe((quotation) => {
        this.quotation = quotation ? { ...quotation } : this.createDefaultQuotation();
      });
      return;
    }

    this.quotation = this.createDefaultQuotation();
  }

  cancel(): void {
    this.router.navigate(['/admin/quotations/list']);
  }

  get availableWorkflowStatuses(): QuotationRecord['workflowStatus'][] {
    const transitions: Record<QuotationRecord['workflowStatus'], QuotationRecord['workflowStatus'][]> = {
      DRAFT: ['DRAFT', 'SUBMITTED'],
      SUBMITTED: ['SUBMITTED', 'NEGOTIATING', 'REJECTED'],
      NEGOTIATING: ['NEGOTIATING', 'APPROVED', 'REJECTED'],
      APPROVED: ['APPROVED'],
      REJECTED: ['REJECTED', 'DRAFT']
    };

    return transitions[this.quotation.workflowStatus];
  }

  get availableLifecycleStatuses(): QuotationRecord['lifecycleStatus'][] {
    const transitions: Record<QuotationRecord['lifecycleStatus'], QuotationRecord['lifecycleStatus'][]> = {
      OPEN: ['OPEN', 'EXPIRED', 'CONVERTED', 'CANCELLED'],
      EXPIRED: ['EXPIRED'],
      CONVERTED: ['CONVERTED'],
      CANCELLED: ['CANCELLED']
    };

    return transitions[this.quotation.lifecycleStatus];
  }

  private createDefaultQuotation(): QuotationRecord {
    return {
      quotationCode: '',
      companyId: undefined,
      workflowStatus: 'DRAFT',
      lifecycleStatus: 'OPEN',
      validUntil: ''
    };
  }
}
