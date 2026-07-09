import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { BuyerRecord } from '../../buyer.model';
import { BuyerService } from '../../buyer.service';

@Component({
  selector: 'app-buyer-details',
  templateUrl: './buyer-details.component.html',
  styleUrls: ['./buyer-details.component.css']
})
export class BuyerDetailsComponent implements OnInit {
  buyer?: BuyerRecord;
  loading = true;
  actionLoading = false;
  errorMessage = '';
  actionErrorMessage = '';
  private buyerId = 0;

  constructor(private buyerService: BuyerService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.buyerId = Number(id);
      this.loadBuyer();
    } else {
      this.router.navigate(['/admin/buyers/list']);
    }
  }

  loadBuyer(): void {
    if (!this.buyerId) {
      this.errorMessage = 'Buyer record could not be found.';
      return;
    }

    this.loading = !this.buyer;
    this.actionLoading = !!this.buyer;
    this.errorMessage = '';
    this.buyerService.getBuyerById(this.buyerId).subscribe({
      next: (buyer) => {
        this.buyer = buyer;
        this.loading = false;
        this.actionLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.actionLoading = false;
        this.errorMessage = error.error?.message || 'Unable to load buyer details.';
      }
    });
  }

  activateBuyer(): void {
    this.runAction(this.buyerService.activateBuyer(this.buyerId), 'Unable to activate buyer.');
  }

  inactiveBuyer(): void {
    this.runAction(this.buyerService.inactiveBuyer(this.buyerId), 'Unable to mark buyer inactive.');
  }

  suspendBuyer(): void {
    this.runAction(this.buyerService.suspendBuyer(this.buyerId), 'Unable to suspend buyer.');
  }

  get complianceScore(): number {
    if (!this.buyer) {
      return 0;
    }
    return [this.buyer.tradeLicenseNo, this.buyer.tinNo].filter(Boolean).length * 50;
  }

  get profileHealth(): number {
    if (!this.buyer) {
      return 0;
    }
    const checks = [
      this.buyer.buyerName,
      this.buyer.contactPerson,
      this.buyer.phone,
      this.buyer.email,
      this.buyer.address,
      this.buyer.district,
      this.buyer.division,
      this.buyer.tradeLicenseNo,
      this.buyer.tinNo
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  getInitials(name: string): string {
    return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase();
  }

  getBuyerTypeIcon(type: BuyerRecord['buyerType']): string {
    const icons: Record<BuyerRecord['buyerType'], string> = {
      RETAILER: 'bi-shop',
      WHOLESALER: 'bi-boxes',
      DEALER: 'bi-briefcase-fill',
      AGRO_FARM: 'bi-flower1',
      NGO: 'bi-people-fill',
      INSTITUTION: 'bi-building-fill'
    };
    return icons[type];
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  onEdit(): void {
    if (this.buyer?.id) {
      this.router.navigate(['/admin/buyers/edit', this.buyer.id]);
    }
  }

  onBack(): void {
    this.router.navigate(['/admin/buyers/list']);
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

  private runAction(request$: ReturnType<BuyerService['activateBuyer']>, fallbackMessage: string): void {
    this.actionLoading = true;
    this.actionErrorMessage = '';
    request$.subscribe({
      next: (buyer) => {
        this.buyer = buyer;
        this.actionLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.actionLoading = false;
        this.actionErrorMessage = error.error?.message || fallbackMessage;
      }
    });
  }
}
