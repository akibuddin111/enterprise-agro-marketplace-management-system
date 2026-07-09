import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { BuyerRecord, BuyerStatus } from '../../buyer.model';
import { BuyerService } from '../../buyer.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

type BuyerViewFilter = 'ALL' | 'PENDING' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

@Component({
  selector: 'app-buyer-list',
  templateUrl: './buyer-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './buyer-list.component.css']
})
export class BuyerListComponent implements OnInit {
  buyers: BuyerRecord[] = [];
  selectedView: BuyerViewFilter = 'ALL';
  searchQuery: string = '';
  openStatusDropdownId?: number;

  constructor(
    private buyerService: BuyerService,
    private router: Router,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadBuyers();
  }

  loadBuyers(): void {
    this.buyerService
      .getAllBuyers(this.getFiltersForSelectedView())
      .subscribe((buyers) => (this.buyers = this.filterBuyersForSelectedView(buyers)));
  }

  onViewFilterChange(): void {
    this.loadBuyers();
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.buyerService.getAllBuyers().subscribe((buyers) => {
        this.buyers = buyers.filter(
          (buyer) =>
            buyer.buyerName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            buyer.buyerCode?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            buyer.contactPerson.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            buyer.phone.includes(this.searchQuery) ||
            buyer.email?.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      });
    } else {
      this.loadBuyers();
    }
  }

  viewBuyer(buyer: BuyerRecord): void {
    if (buyer.id) {
      this.router.navigate(['/admin/buyers/details', buyer.id]);
    }
  }

  editBuyer(buyer: BuyerRecord): void {
    if (buyer.id) {
      this.router.navigate(['/admin/buyers/edit', buyer.id]);
    }
  }

  toggleStatusDropdown(buyerId?: number): void {
    if (!buyerId) return;

    this.openStatusDropdownId = this.openStatusDropdownId === buyerId ? undefined : buyerId;
  }

  changeBuyerStatus(buyer: BuyerRecord, status: Exclude<BuyerStatus, 'PENDING'>): void {
    this.openStatusDropdownId = undefined;

    switch (status) {
      case 'ACTIVE':
        this.activateBuyer(buyer);
        break;
      case 'INACTIVE':
        this.inactiveBuyer(buyer);
        break;
      case 'SUSPENDED':
        this.suspendBuyer(buyer);
        break;
    }
  }

  deleteBuyer(buyer: BuyerRecord): void {
    const buyerId = buyer.id;
    if (!buyerId) return;

    this.alertService.confirmDelete(`Are you sure you want to delete buyer "${buyer.buyerName}"?`).then((result) => {
      if (!result.isConfirmed) return;
      this.buyerService.deleteBuyer(buyerId).subscribe(() => this.loadBuyers());
    });
  }

  activateBuyer(buyer: BuyerRecord): void {
    const buyerId = buyer.id;
    if (!buyerId) return;

    this.alertService.confirm(`Activate buyer "${buyer.buyerName}"?`).then((result) => {
      if (!result.isConfirmed) return;
      this.buyerService.activateBuyer(buyerId).subscribe(() => this.loadBuyers());
    });
  }

  inactiveBuyer(buyer: BuyerRecord): void {
    const buyerId = buyer.id;
    if (!buyerId) return;

    this.alertService.confirm(`Mark buyer "${buyer.buyerName}" as inactive?`).then((result) => {
      if (!result.isConfirmed) return;
      this.buyerService.inactiveBuyer(buyerId).subscribe(() => this.loadBuyers());
    });
  }

  suspendBuyer(buyer: BuyerRecord): void {
    const buyerId = buyer.id;
    if (!buyerId) return;

    this.alertService.confirm(`Suspend buyer "${buyer.buyerName}"?`).then((result) => {
      if (!result.isConfirmed) return;
      this.buyerService.suspendBuyer(buyerId).subscribe(() => this.loadBuyers());
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'ACTIVE':
        return 'bg-success-subtle text-success';
      case 'PENDING':
        return 'bg-warning-subtle text-warning';
      case 'INACTIVE':
        return 'bg-secondary-subtle text-secondary';
      case 'SUSPENDED':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-info-subtle text-info';
    }
  }

  getInitials(name: string): string {
    return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  private getFiltersForSelectedView(): { status?: string } | undefined {
    switch (this.selectedView) {
      case 'PENDING':
        return { status: 'PENDING' };
      case 'ACTIVE':
        return { status: 'ACTIVE' };
      case 'INACTIVE':
        return { status: 'INACTIVE' };
      case 'SUSPENDED':
        return { status: 'SUSPENDED' };
      default:
        return undefined;
    }
  }

  private filterBuyersForSelectedView(buyers: BuyerRecord[]): BuyerRecord[] {
    switch (this.selectedView) {
      case 'PENDING':
        return buyers.filter((buyer) => buyer.status === 'PENDING');
      case 'ACTIVE':
        return buyers.filter((buyer) => buyer.status === 'ACTIVE');
      case 'INACTIVE':
        return buyers.filter((buyer) => buyer.status === 'INACTIVE');
      case 'SUSPENDED':
        return buyers.filter((buyer) => buyer.status === 'SUSPENDED');
      default:
        return buyers;
    }
  }
}
