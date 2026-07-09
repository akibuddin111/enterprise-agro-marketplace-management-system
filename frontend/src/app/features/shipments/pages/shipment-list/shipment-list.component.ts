import { Component, OnInit } from '@angular/core';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { ShipmentRecord } from '../../shipment.model';
import { ShipmentService } from '../../shipment.service';

@Component({
  selector: 'app-shipment-list',
  template: `
    <div class="shipment-directory">
      <div class="message-banner" *ngIf="errorMessage">
        <i class="bi bi-exclamation-octagon-fill"></i>
        <span>{{ errorMessage }}</span>
        <button type="button" (click)="refreshData()">Try again</button>
      </div>

      <section class="directory-panel">
        <div class="directory-toolbar">
          <div class="toolbar-heading">
            <span class="toolbar-icon"><i class="bi bi-truck"></i></span>
            <div>
              <h2>Shipment Directory</h2>
              <p>{{ filteredShipments.length }} of {{ shipments.length }} shipments displayed</p>
            </div>
          </div>

          <div class="filter-group">
            <label class="search-field">
              <i class="bi bi-search"></i>
              <input
                type="search"
                [(ngModel)]="searchTerm"
                placeholder="Search shipment, order, vendor or courier"
                aria-label="Search shipments" />
            </label>

            <label class="filter-select">
              <i class="bi bi-activity"></i>
              <select [(ngModel)]="selectedStatus" aria-label="Filter by shipment status">
                <option value="ALL">All statuses</option>
                <option value="PENDING">Pending</option>
                <option value="PICKED">Picked</option>
                <option value="DISPATCHED">Dispatched</option>
                <option value="IN_TRANSIT">In transit</option>
                <option value="DELIVERED">Delivered</option>
                <option value="RETURNED">Returned</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </label>

            <button type="button" class="clear-button" *ngIf="hasActiveFilters" (click)="clearFilters()">
              <i class="bi bi-x-circle"></i> Clear
            </button>

            <button type="button" class="toolbar-refresh" (click)="refreshData()" [disabled]="loading">
              <i class="bi bi-arrow-clockwise" [class.spinning]="loading"></i> Refresh
            </button>

            <a class="toolbar-add" routerLink="/admin/shipments/create">
              <i class="bi bi-plus-circle-fill"></i> Create Shipment
            </a>
          </div>
        </div>

        <div class="loading-state" *ngIf="loading">
          <span class="loading-spinner"></span>
          <strong>Loading shipment directory</strong>
          <p>Synchronizing dispatch and tracking records...</p>
        </div>

        <div class="table-responsive" *ngIf="!loading && filteredShipments.length">
          <table class="shipment-table">
            <thead>
              <tr>
                <th>Shipment identity</th>
                <th>Order</th>
                <th>Vendor</th>
                <th>Warehouse</th>
                <th>Courier</th>
                <th>ETA</th>
                <th>Status</th>
                <th class="actions-column">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let shipment of filteredShipments; trackBy: trackByShipmentId">
                <td>
                  <div class="shipment-identity">
                    <span class="shipment-avatar">{{ getInitials(shipment.shipmentCode) }}</span>
                    <div>
                      <strong>{{ shipment.shipmentCode }}</strong>
                      <span>{{ shipment.trackingNumber || 'No tracking number' }}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="stack-cell">
                    <strong>{{ shipment.orderCode || shipment.orderId || 'No order' }}</strong>
                    <span>{{ shipment.companyName || 'Marketplace buyer' }}</span>
                  </div>
                </td>
                <td>
                  <span class="type-badge vendor"><i class="bi bi-shop"></i>{{ shipment.vendorName || shipment.vendorId || 'Unassigned' }}</span>
                </td>
                <td>
                  <div class="warehouse-cell">
                    <i class="bi bi-boxes"></i>
                    <div>
                      <strong>{{ shipment.warehouseName || shipment.warehouseId || 'No warehouse' }}</strong>
                      <span>{{ shipment.shippingAddressLabel || 'No address label' }}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="stack-cell">
                    <strong>{{ shipment.courierName || 'No courier' }}</strong>
                    <span>{{ shipment.dispatchDate ? (shipment.dispatchDate | date:'mediumDate') : 'Not dispatched' }}</span>
                  </div>
                </td>
                <td>{{ shipment.estimatedDeliveryDate ? (shipment.estimatedDeliveryDate | date:'mediumDate') : 'Not set' }}</td>
                <td>
                  <span class="status-badge" [ngClass]="'status-' + shipment.shipmentStatus.toLowerCase()">
                    <span></span>{{ formatStatus(shipment.shipmentStatus) }}
                  </span>
                </td>
                <td class="actions-column">
                  <div class="actions">
                    <a class="action secondary" [routerLink]="['../details', shipment.id]" title="View details"><i class="bi bi-eye"></i></a>
                    <a class="action warning" [routerLink]="['../tracking', shipment.id]" title="Track shipment"><i class="bi bi-geo-alt"></i></a>
                    <a class="action" [routerLink]="['../edit', shipment.id]" title="Edit shipment"><i class="bi bi-pencil"></i></a>
                    <button type="button" class="action danger" (click)="deleteShipment(shipment)" title="Delete shipment"><i class="bi bi-trash"></i></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="empty-state" *ngIf="!loading && !filteredShipments.length">
          <span><i class="bi bi-truck"></i></span>
          <h3>{{ shipments.length ? 'No shipments match your filters' : 'No shipments found' }}</h3>
          <p>{{ shipments.length ? 'Adjust or clear the current search filters.' : 'Create the first dispatch record.' }}</p>
          <button type="button" *ngIf="shipments.length" (click)="clearFilters()">Clear filters</button>
          <a *ngIf="!shipments.length" routerLink="/admin/shipments/create">Create shipment</a>
        </div>
      </section>
    </div>
  `,
  styleUrls: ['./shipment-list.component.css']
})
export class ShipmentListComponent implements OnInit {
  shipments: ShipmentRecord[] = [];
  loading = false;
  errorMessage = '';
  searchTerm = '';
  selectedStatus = 'ALL';

  constructor(
    private shipmentService: ShipmentService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadShipments();
  }

  get filteredShipments(): ShipmentRecord[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.shipments.filter((shipment) => {
      const matchesSearch = !search || [
        shipment.shipmentCode,
        shipment.orderCode,
        shipment.vendorName,
        shipment.warehouseName,
        shipment.companyName,
        shipment.courierName,
        shipment.trackingNumber,
        shipment.shippingAddressLabel
      ].some((value) => String(value || '').toLowerCase().includes(search));
      const matchesStatus = this.selectedStatus === 'ALL' || shipment.shipmentStatus === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm.trim() || this.selectedStatus !== 'ALL';
  }

  loadShipments(): void {
    this.loading = true;
    this.errorMessage = '';
    this.shipmentService.getShipments().subscribe({
      next: (items) => {
        this.shipments = items || [];
        this.loading = false;
      },
      error: () => {
        this.shipments = [];
        this.errorMessage = 'Unable to load shipments. Please try again.';
        this.loading = false;
      }
    });
  }

  refreshData(): void {
    this.loadShipments();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = 'ALL';
  }

  deleteShipment(shipment: ShipmentRecord): void {
    const shipmentId = shipment.id;
    if (!shipmentId) return;

    this.alertService.confirmDelete(`Delete shipment ${shipment.shipmentCode}?`).then((result) => {
      if (!result.isConfirmed) return;

      this.errorMessage = '';
      this.shipmentService.deleteShipment(shipmentId).subscribe({
        next: () => this.loadShipments(),
        error: () => {
          this.errorMessage = 'Unable to delete shipment. Please try again.';
        }
      });
    });
  }

  getInitials(value: string): string {
    return value
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'SH';
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  trackByShipmentId(index: number, shipment: ShipmentRecord): number {
    return shipment.id || index;
  }
}
