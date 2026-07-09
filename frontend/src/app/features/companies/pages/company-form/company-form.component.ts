import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { Company } from '../../company.model';
import { CompanyService } from '../../company.service';

@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.css']
})
export class CompanyFormComponent implements OnInit {
  company: Company = this.createDefaultCompany();
  isEditMode = false;
  private companyId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private companyService: CompanyService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.companyId = id;
      this.companyService.getCompanyById(id).subscribe((company) => {
        this.company = { ...company };
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.companyId
      ? this.companyService.updateCompany(this.companyId, this.company)
      : this.companyService.createCompany(this.company);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Company updated successfully.' : 'Company created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/companies']));
      },
      error: () => {
        this.alertService.error('Unable to save company. Please try again.');
      }
    });
  }

  reset(): void {
    if (this.isEditMode && this.companyId) {
      this.companyService.getCompanyById(this.companyId).subscribe((company) => {
        this.company = { ...company };
      });
      return;
    }

    this.company = this.createDefaultCompany();
  }

  cancel(): void {
    this.router.navigate(['/admin/companies']);
  }

  private createDefaultCompany(): Company {
    return {
      companyCode: 'COM-00001',
      companyName: 'Green Valley Agro Ltd.',
      companyType: 'BUYER',
      email: 'contact@greenvalleyagro.com',
      phone: '+8801700000000',
      tradeLicenseNumber: 'TRD-2026-0001',
      taxNumber: 'TIN-2026-0001',
      city: 'Dhaka',
      country: 'Bangladesh',
      status: 'ACTIVE'
    };
  }
}
