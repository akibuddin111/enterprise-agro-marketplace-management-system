import { Component, OnInit } from '@angular/core';
import { AuthShellService } from '../../core/services/auth-shell.service';

@Component({
  selector: 'app-smart-dashboard',
  template: `
    <app-admin-dashboard *ngIf="isAdmin"></app-admin-dashboard>
    <app-supplier-dashboard *ngIf="isSupplier"></app-supplier-dashboard>
    <app-buyer-dashboard *ngIf="isBuyer"></app-buyer-dashboard>
  `
})
export class SmartDashboardComponent implements OnInit {
  isAdmin = false;
  isSupplier = false;
  isBuyer = false;

  constructor(private authShellService: AuthShellService) {}

  ngOnInit(): void {
    const userType = this.authShellService.getUserType();
    this.isAdmin = userType === 'SUPER_ADMIN' || userType === 'ADMIN_STAFF';
    this.isSupplier = userType === 'VENDOR_ORGANIZATION';
    this.isBuyer = userType === 'BUYER_COMPANY_STAFF';

    console.log('Smart Dashboard - User Type:', userType);
    console.log('isAdmin:', this.isAdmin, 'isSupplier:', this.isSupplier, 'isBuyer:', this.isBuyer);
  }
}
