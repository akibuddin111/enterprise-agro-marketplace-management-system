import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Company } from '../../company.model';
import { CompanyService } from '../../company.service';

@Component({
  selector: 'app-company-details',
  templateUrl: './company-details.component.html',
  styleUrls: ['./company-details.component.css']
})
export class CompanyDetailsComponent implements OnInit {
  company?: Company;
  loading = false;
  actionLoading = false;
  errorMessage = '';
  actionErrorMessage = '';
  private companyId = 0;

  constructor(private route: ActivatedRoute, private companyService: CompanyService) {}

  ngOnInit(): void {
    this.companyId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCompany();
  }

  loadCompany(): void {
    if (!this.companyId) {
      this.errorMessage = 'Company record could not be found.';
      return;
    }

    this.loading = !this.company;
    this.actionLoading = !!this.company;
    this.errorMessage = '';
    this.companyService.getCompanyById(this.companyId).subscribe({
      next: (company) => {
        this.company = company;
        this.loading = false;
        this.actionLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.actionLoading = false;
        this.errorMessage = error.error?.message || 'Unable to load company profile.';
      }
    });
  }

  changeStatus(status: Company['status']): void {
    if (!this.company || !this.company.id || this.company.status === status) {
      return;
    }

    this.actionLoading = true;
    this.actionErrorMessage = '';
    this.companyService.updateCompany(this.company.id, { ...this.company, status }).subscribe({
      next: (company) => {
        this.company = company;
        this.actionLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.actionLoading = false;
        this.actionErrorMessage = error.error?.message || 'Unable to update company status.';
      }
    });
  }

  get profileHealth(): number {
    if (!this.company) {
      return 0;
    }

    const checks = [
      !!this.company.companyName,
      !!this.company.companyCode,
      !!this.company.email,
      !!this.company.phone,
      !!this.company.city || !!this.company.district,
      !!this.company.country,
      !!this.company.tradeLicenseNumber,
      !!this.company.taxNumber
    ];

    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  get locationSummary(): string {
    if (!this.company) {
      return 'Location unavailable';
    }

    return [this.company.city, this.company.district, this.company.country].filter(Boolean).join(', ') || 'Location unavailable';
  }

  getInitials(companyName: string): string {
    return companyName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'CO';
  }

  getCompanyTypeLabel(companyType: Company['companyType']): string {
    const labels: Record<Company['companyType'], string> = {
      PLATFORM: 'Platform',
      VENDOR: 'Vendor',
      BUYER: 'Buyer'
    };
    return labels[companyType];
  }

  getCompanyTypeIcon(companyType: Company['companyType']): string {
    const icons: Record<Company['companyType'], string> = {
      PLATFORM: 'bi-building-gear',
      VENDOR: 'bi-shop',
      BUYER: 'bi-cart-check'
    };
    return icons[companyType];
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }
}
