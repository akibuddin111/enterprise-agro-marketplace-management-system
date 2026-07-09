import { Component, OnInit } from '@angular/core';

import { VendorRecord } from '../../vendor.model';
import { VendorService } from '../../vendor.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

type VendorViewFilter = 'ALL' | 'PENDING' | 'ACTIVE' | 'REJECTED' | 'SUSPENDED' | 'DELETED';

@Component({
  selector: 'app-vendor-list',
  templateUrl: './vendor-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './vendor-list.component.css']
})
export class VendorListComponent implements OnInit {
  vendors: VendorRecord[] = [];
  selectedView: VendorViewFilter = 'ALL';
  openDropdownId: number | null = null;
  searchTerm = '';

  get filteredVendors(): VendorRecord[] {
    const search = this.searchTerm.trim().toLowerCase();
    return this.vendors.filter((vendor) => !search || [vendor.vendorName, vendor.vendorCode, vendor.companyName, vendor.contactPersonName, vendor.contactPersonEmail, vendor.contactPersonPhone].some((value) => (value || '').toLowerCase().includes(search)));
  }

  getInitials(name: string): string {
    return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  constructor(
    private vendorService: VendorService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadVendors();
  }

  loadVendors(): void {
    this.vendorService
      .getVendors(this.getFiltersForSelectedView())
      .subscribe((vendors) => (this.vendors = this.filterVendorsForSelectedView(vendors)));
  }

  onViewFilterChange(): void {
    this.loadVendors();
  }

  approveVendor(vendor: VendorRecord): void {
    if (!vendor.id) {
      return;
    }

    this.vendorService.approveVendor(vendor.id).subscribe(() => {
      this.closeDropdown();
      this.loadVendors();
    });
  }

  rejectVendor(vendor: VendorRecord): void {
    if (!vendor.id) {
      return;
    }

    this.vendorService.rejectVendor(vendor.id).subscribe(() => {
      this.closeDropdown();
      this.loadVendors();
    });
  }

  suspendVendor(vendor: VendorRecord): void {
    if (!vendor.id) {
      return;
    }

    this.vendorService.suspendVendor(vendor.id).subscribe(() => {
      this.closeDropdown();
      this.loadVendors();
    });
  }

  deleteVendor(vendor: VendorRecord): void {
    const vendorId = vendor.id;
    if (!vendorId) {
      return;
    }

    this.alertService.confirmDelete(`Are you sure you want to delete ${vendor.vendorName}?`).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.closeDropdown();
      this.vendorService.deleteVendor(vendorId).subscribe(() => this.loadVendors());
    });
  }

  restoreVendor(vendor: VendorRecord): void {
    if (!vendor.id) {
      return;
    }

    this.closeDropdown();
    this.vendorService.restoreVendor(vendor.id).subscribe(() => this.loadVendors());
  }

  toggleApprovalDropdown(vendorId?: number): void {
    if (this.openDropdownId === vendorId) {
      this.openDropdownId = null;
    } else {
      this.openDropdownId = vendorId || null;
    }
  }

  closeDropdown(): void {
    this.openDropdownId = null;
  }

  canApprove(vendor: VendorRecord): boolean {
    return vendor.approvalStatus !== 'APPROVED';
  }

  canReject(vendor: VendorRecord): boolean {
    return vendor.approvalStatus !== 'REJECTED';
  }

  canSuspend(vendor: VendorRecord): boolean {
    return vendor.lifecycleStatus === 'ACTIVE';
  }

  getApprovalBadgeClass(approvalStatus: string): string {
    switch (approvalStatus) {
      case 'PENDING':
        return 'bg-warning-subtle text-warning';
      case 'APPROVED':
        return 'bg-success-subtle text-success';
      case 'REJECTED':
        return 'bg-danger-subtle text-danger';
      case 'SUSPENDED':
        return 'bg-secondary-subtle text-secondary';
      default:
        return 'bg-info-subtle text-info';
    }
  }

  private getFiltersForSelectedView(): { approvalStatus?: string; lifecycleStatus?: string } | undefined {
    switch (this.selectedView) {
      case 'PENDING':
        return { approvalStatus: 'PENDING' };
      case 'ACTIVE':
        return { approvalStatus: 'APPROVED', lifecycleStatus: 'ACTIVE' };
      case 'REJECTED':
        return { approvalStatus: 'REJECTED' };
      case 'SUSPENDED':
        return { lifecycleStatus: 'SUSPENDED' };
      case 'DELETED':
        return { lifecycleStatus: 'DELETED' };
      default:
        return undefined;
    }
  }

  private filterVendorsForSelectedView(vendors: VendorRecord[]): VendorRecord[] {
    switch (this.selectedView) {
      case 'PENDING':
        return vendors.filter((vendor) => vendor.approvalStatus === 'PENDING');
      case 'ACTIVE':
        return vendors.filter(
          (vendor) => vendor.approvalStatus === 'APPROVED' && vendor.lifecycleStatus === 'ACTIVE'
        );
      case 'REJECTED':
        return vendors.filter((vendor) => vendor.approvalStatus === 'REJECTED');
      case 'SUSPENDED':
        return vendors.filter((vendor) => vendor.lifecycleStatus === 'SUSPENDED');
      case 'DELETED':
        return vendors.filter((vendor) => vendor.lifecycleStatus === 'DELETED');
      default:
        return vendors;
    }
  }
}
