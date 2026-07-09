import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

import { VendorRecord } from '../../vendor.model';
import { VendorService } from '../../vendor.service';

@Component({
  selector: 'app-vendor-details',
  templateUrl: './vendor-details.component.html',
  styleUrls: ['./vendor-details.component.css']
})
export class VendorDetailsComponent implements OnInit {
  vendor?: VendorRecord;
  loading = false;
  actionLoading = false;
  errorMessage = '';
  actionErrorMessage = '';
  readonly onboardingSteps = [
    { label: 'Profile', helper: 'Vendor registered', icon: 'bi-person-vcard' },
    { label: 'Documents', helper: 'Files collected', icon: 'bi-files' },
    { label: 'Review', helper: 'Compliance review', icon: 'bi-search' },
    { label: 'Approval', helper: 'Decision pending', icon: 'bi-patch-check' },
    { label: 'Enabled', helper: 'Marketplace access', icon: 'bi-shop' }
  ];
  private vendorId = 0;

  constructor(private route: ActivatedRoute, private vendorService: VendorService) {}

  ngOnInit(): void {
    this.vendorId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadVendor();
  }

  loadVendor(): void {
    if (!this.vendorId) {
      this.errorMessage = 'Vendor record could not be found.';
      return;
    }

    this.loading = !this.vendor;
    this.actionLoading = !!this.vendor;
    this.errorMessage = '';
    this.vendorService.getVendorById(this.vendorId).subscribe({
      next: (vendor) => {
        this.vendor = vendor;
        this.loading = false;
        this.actionLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.actionLoading = false;
        this.errorMessage = error.error?.message || 'Unable to load vendor profile.';
      }
    });
  }

  approveVendor(): void {
    this.runAction(this.vendorService.approveVendor(this.vendorId), 'Unable to approve vendor.');
  }

  rejectVendor(): void {
    this.runAction(this.vendorService.rejectVendor(this.vendorId), 'Unable to reject vendor.');
  }

  suspendVendor(): void {
    this.runAction(this.vendorService.suspendVendor(this.vendorId), 'Unable to suspend vendor.');
  }

  get documentCount(): number {
    return this.vendor?.documents?.length || 0;
  }

  get verifiedDocumentCount(): number {
    return (this.vendor?.documents || []).filter((document) => document.verificationStatus === 'APPROVED').length;
  }

  get currentOnboardingStep(): number {
    const status = this.vendor?.onboardingStatus;
    const steps: Record<string, number> = {
      NOT_STARTED: 0,
      DOCUMENT_COLLECTION: 1,
      DOCUMENT_REVIEW: 2,
      APPROVAL_PENDING: 3,
      APPROVED: 4,
      REJECTED: 3
    };
    return status ? steps[status] : 0;
  }

  get onboardingProgress(): number {
    return Math.round(((this.currentOnboardingStep + 1) / this.onboardingSteps.length) * 100);
  }

  get profileHealth(): number {
    if (!this.vendor) {
      return 0;
    }
    const checks = [
      !!this.vendor.companyName,
      !!this.vendor.contactPersonName,
      !!this.vendor.contactPersonEmail,
      !!this.vendor.contactPersonPhone,
      this.documentCount > 0
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  getInitials(name: string): string {
    return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  private runAction(request$: ReturnType<VendorService['approveVendor']>, fallbackMessage: string): void {
    this.actionLoading = true;
    this.actionErrorMessage = '';
    request$.subscribe({
      next: (vendor) => {
        this.vendor = vendor;
        this.actionLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.actionLoading = false;
        this.actionErrorMessage = error.error?.message || fallbackMessage;
      }
    });
  }
}
