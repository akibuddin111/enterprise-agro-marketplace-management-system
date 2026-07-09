import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { CompanyService } from '../../../companies/company.service';
import { OrderService } from '../../../orders/order.service';
import { VendorService } from '../../../vendors/vendor.service';
import { WarehouseService } from '../../../warehouses/warehouse.service';
import { ShipmentItemRecord, ShipmentRecord } from '../../shipment.model';
import { ShipmentService } from '../../shipment.service';

@Component({
  selector: 'app-shipment-form',
  template: `
    <app-page-header
      [title]="isEditMode ? 'Edit Shipment' : 'Create Shipment'"
      subtitle="Configure dispatch ownership, warehouse source, and initial shipment item plan.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Shipment Code</label>
              <input class="form-control" [(ngModel)]="shipment.shipmentCode" name="shipmentCode" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Order</label>
              <select class="form-select" [(ngModel)]="shipment.orderId" name="orderId">
                <option [ngValue]="undefined">Select order</option>
                <option *ngFor="let order of orders" [ngValue]="order.id">{{ order.orderCode }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Vendor</label>
              <select class="form-select" [(ngModel)]="shipment.vendorId" name="vendorId">
                <option [ngValue]="undefined">Select vendor</option>
                <option *ngFor="let vendor of vendors" [ngValue]="vendor.id">{{ vendor.vendorName }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Warehouse</label>
              <select class="form-select" [(ngModel)]="shipment.warehouseId" name="warehouseId">
                <option [ngValue]="undefined">Select warehouse</option>
                <option *ngFor="let warehouse of warehouses" [ngValue]="warehouse.id">{{ warehouse.warehouseName }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Buyer Company</label>
              <select class="form-select" [(ngModel)]="shipment.companyId" name="companyId">
                <option [ngValue]="undefined">Select company</option>
                <option *ngFor="let company of companies" [ngValue]="company.id">{{ company.companyName }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Address Label</label>
              <input class="form-control" [(ngModel)]="shipment.shippingAddressLabel" name="shippingAddressLabel" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="shipment.shipmentStatus" name="shipmentStatus">
                <option value="PENDING">PENDING</option>
                <option value="PICKED">PICKED</option>
                <option value="DISPATCHED">DISPATCHED</option>
                <option value="IN_TRANSIT">IN_TRANSIT</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="RETURNED">RETURNED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label">Courier Name</label>
              <input class="form-control" [(ngModel)]="shipment.courierName" name="courierName" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Tracking Number</label>
              <input class="form-control" [(ngModel)]="shipment.trackingNumber" name="trackingNumber" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Dispatch Date</label>
              <input class="form-control" type="date" [(ngModel)]="shipment.dispatchDate" name="dispatchDate" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Estimated Delivery</label>
              <input class="form-control" type="date" [(ngModel)]="shipment.estimatedDeliveryDate" name="estimatedDeliveryDate" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Delivered Date</label>
              <input class="form-control" type="date" [(ngModel)]="shipment.deliveredDate" name="deliveredDate" />
            </div>
            <div class="col-12">
              <label class="form-label">Shipment Item Summary</label>
              <textarea class="form-control" rows="3" [ngModel]="itemSummary" (ngModelChange)="itemSummary = $event" name="itemSummary"></textarea>
            </div>
            <div class="col-12">
              <label class="form-label">Notes</label>
              <textarea class="form-control" rows="3" [(ngModel)]="shipment.notes" name="notes"></textarea>
            </div>
          </div>
        </form>

        <app-form-actions (save)="save()" (reset)="reset()" (cancel)="cancel()"></app-form-actions>
      </div>
    </div>
  `
})
export class ShipmentFormComponent implements OnInit {
  shipment: ShipmentRecord = this.createDefaultShipment();
  itemSummary = 'Hybrid Rice Seed 25KG x 10';
  isEditMode = false;
  private shipmentId?: number;

  orders: Array<{ id?: number; orderCode: string }> = [];
  vendors: Array<{ id?: number; vendorName: string }> = [];
  warehouses: Array<{ id?: number; warehouseName: string }> = [];
  companies: Array<{ id?: number; companyName: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private shipmentService: ShipmentService,
    private orderService: OrderService,
    private vendorService: VendorService,
    private warehouseService: WarehouseService,
    private companyService: CompanyService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.orderService.getOrders().subscribe((items) => (this.orders = items));
    this.vendorService.getVendors().subscribe((items) => (this.vendors = items));
    this.warehouseService.getWarehouses().subscribe((items) => (this.warehouses = items));
    this.companyService.getCompanies().subscribe((items) => (this.companies = items));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.shipmentId = id;
      this.shipmentService.getShipmentById(id).subscribe((item) => {
        if (item) {
          this.shipment = { ...item, items: [...item.items], trackingHistory: [...item.trackingHistory] };
          this.itemSummary = item.items.map((shipmentItem) => `${shipmentItem.productVariantName} x ${shipmentItem.quantity}`).join('\n');
        }
      });
    }
  }

  save(): void {
    this.shipment.orderCode = this.orders.find((item) => item.id === this.shipment.orderId)?.orderCode;
    this.shipment.vendorName = this.vendors.find((item) => item.id === this.shipment.vendorId)?.vendorName;
    this.shipment.warehouseName = this.warehouses.find((item) => item.id === this.shipment.warehouseId)?.warehouseName;
    this.shipment.companyName = this.companies.find((item) => item.id === this.shipment.companyId)?.companyName;
    this.shipment.items = this.parseItems(this.itemSummary);

    const request$ = this.isEditMode && this.shipmentId
      ? this.shipmentService.updateShipment(this.shipmentId, this.shipment)
      : this.shipmentService.createShipment(this.shipment);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Shipment updated successfully.' : 'Shipment created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/shipments/list']));
      },
      error: () => this.alertService.error('Unable to save shipment. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.shipmentId) {
      this.shipmentService.getShipmentById(this.shipmentId).subscribe((item) => {
        this.shipment = item ? { ...item, items: [...item.items], trackingHistory: [...item.trackingHistory] } : this.createDefaultShipment();
        this.itemSummary = item ? item.items.map((shipmentItem) => `${shipmentItem.productVariantName} x ${shipmentItem.quantity}`).join('\n') : '';
      });
      return;
    }

    this.shipment = this.createDefaultShipment();
    this.itemSummary = '';
  }

  cancel(): void {
    this.router.navigate(['/admin/shipments/list']);
  }

  private parseItems(raw: string): ShipmentItemRecord[] {
    return raw
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => !!line)
      .map((line, index) => {
        const [productVariantName, qtyValue] = line.split('x').map((part) => part.trim());
        return {
          id: index + 1,
          productVariantName,
          quantity: Number(qtyValue) || 0
        };
      });
  }

  private createDefaultShipment(): ShipmentRecord {
    return {
      shipmentCode: '',
      shipmentStatus: 'PENDING',
      items: [],
      trackingHistory: [],
      notes: ''
    };
  }
}
