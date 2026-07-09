import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { Company } from '../../company.model';
import { CompanyService } from '../../company.service';

@Component({
  selector: 'app-company-list',
  templateUrl: './company-list.component.html',
  styleUrls: ['./company-list.component.css']
})
export class CompanyListComponent implements OnInit {
  companies: Company[] = [];
  searchTerm = '';
  selectedCompanyType = 'ALL';
  selectedStatus = 'ALL';
  loading = false;
  errorMessage = '';
  openStatusDropdownId?: number;

  constructor(
    private companyService: CompanyService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadCompanies();
  }

  get filteredCompanies(): Company[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.companies.filter((company) => {
      const matchesSearch = !search || [
        company.companyName,
        company.companyCode,
        company.email,
        company.phone,
        company.city,
        company.district,
        company.country,
        company.tradeLicenseNumber,
        company.taxNumber
      ].some((value) => (value || '').toLowerCase().includes(search));
      const matchesType = this.selectedCompanyType === 'ALL' || company.companyType === this.selectedCompanyType;
      const matchesStatus = this.selectedStatus === 'ALL' || company.status === this.selectedStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm.trim() || this.selectedCompanyType !== 'ALL' || this.selectedStatus !== 'ALL';
  }

  refreshData(): void {
    this.loadCompanies();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCompanyType = 'ALL';
    this.selectedStatus = 'ALL';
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

  getStatusLabel(status: Company['status']): string {
    return status.charAt(0) + status.slice(1).toLowerCase();
  }

  toggleStatusDropdown(companyId?: number): void {
    if (!companyId) return;

    this.openStatusDropdownId = this.openStatusDropdownId === companyId ? undefined : companyId;
  }

  changeCompanyStatus(company: Company, status: Company['status']): void {
    if (!company.id || company.status === status) return;

    this.openStatusDropdownId = undefined;
    this.errorMessage = '';

    this.companyService.updateCompany(company.id, { ...company, status }).subscribe({
      next: () => this.loadCompanies(),
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.error?.message || 'Unable to update company status.';
      }
    });
  }

  deleteCompany(company: Company): void {
    if (!company.id) return;

    this.alertService.confirmDelete(`Are you sure you want to delete company "${company.companyName}"?`).then((result) => {
      if (!result.isConfirmed || !company.id) return;

      this.errorMessage = '';
      this.companyService.deleteCompany(company.id).subscribe({
        next: () => this.loadCompanies(),
        error: (error: HttpErrorResponse) => {
          this.errorMessage = error.error?.message || 'Unable to delete company.';
        }
      });
    });
  }

  trackByCompanyId(index: number, company: Company): number {
    return company.id || index;
  }

  private loadCompanies(): void {
    this.loading = true;
    this.errorMessage = '';
    this.companyService.getCompanies().subscribe({
      next: (companies) => {
        this.companies = companies || [];
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Unable to load companies.';
      }
    });
  }
}
