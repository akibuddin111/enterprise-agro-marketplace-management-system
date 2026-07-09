import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CompanyService } from '../../../companies/company.service';
import { VendorRecord } from '../../vendor.model';
import { VendorService } from '../../vendor.service';

@Component({
  selector: 'app-vendor-form',
  templateUrl: './vendor-form.component.html',
  styleUrls: ['./vendor-form.component.css']
})
export class VendorFormComponent implements OnInit {
  vendor: VendorRecord = this.createDefaultVendor();
  isEditMode = false;
  private vendorId?: number;
  companies: Array<{ id?: number; companyName: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vendorService: VendorService,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    this.companyService.getCompanies().subscribe((companies) => {
      this.companies = companies;
      if (!this.isEditMode && !this.vendor.companyId && companies.length) {
        this.vendor.companyId = companies[0].id;
      }
    });
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.vendorId = id;
      this.vendorService.getVendorById(id).subscribe((vendor) => {
        if (vendor) {
          this.vendor = { ...vendor };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.vendorId
      ? this.vendorService.updateVendor(this.vendorId, this.vendor)
      : this.vendorService.createVendor(this.vendor);

    request$.subscribe(() => this.router.navigate(['/admin/vendors']));
  }

  reset(): void {
    if (this.isEditMode && this.vendorId) {
      this.vendorService.getVendorById(this.vendorId).subscribe((vendor) => {
        this.vendor = vendor ? { ...vendor } : this.createDefaultVendor();
      });
      return;
    }

    this.vendor = this.createDefaultVendor();
  }

  cancel(): void {
    this.router.navigate(['/admin/vendors']);
  }

  get availableOnboardingStatuses(): VendorRecord['onboardingStatus'][] {
    const transitions: Record<VendorRecord['onboardingStatus'], VendorRecord['onboardingStatus'][]> = {
      NOT_STARTED: ['NOT_STARTED', 'DOCUMENT_COLLECTION'],
      DOCUMENT_COLLECTION: ['DOCUMENT_COLLECTION', 'DOCUMENT_REVIEW', 'REJECTED'],
      DOCUMENT_REVIEW: ['DOCUMENT_REVIEW', 'APPROVAL_PENDING', 'REJECTED'],
      APPROVAL_PENDING: ['APPROVAL_PENDING', 'APPROVED', 'REJECTED'],
      APPROVED: ['APPROVED'],
      REJECTED: ['REJECTED', 'DOCUMENT_COLLECTION']
    };

    return transitions[this.vendor.onboardingStatus];
  }

  private createDefaultVendor(): VendorRecord {
    return {
      vendorCode: 'VEN-00001',
      companyId: undefined,
      vendorName: 'Green Harvest Suppliers',
      contactPersonName: 'Mahmud Hasan',
      contactPersonPhone: '+8801700000000',
      contactPersonEmail: 'contact@greenharvest.com',
      onboardingStatus: 'NOT_STARTED',
      approvalStatus: 'PENDING',
      lifecycleStatus: 'ACTIVE'
    };
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }
}
