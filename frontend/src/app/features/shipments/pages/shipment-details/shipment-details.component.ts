import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ShipmentRecord } from '../../shipment.model';
import { ShipmentService } from '../../shipment.service';

@Component({
  selector: 'app-shipment-details',
  template: `
    <app-page-header
      title="Shipment Details"
      subtitle="Review shipment header data, allocated shipment items, and logistics readiness.">
    </app-page-header>

    <div *ngIf="shipment" class="row g-3">
      <div class="col-lg-5">
        <div class="card admin-card h-100">
          <div class="card-body">
            <dl class="row mb-0">
              <dt class="col-sm-5">Shipment Code</dt>
              <dd class="col-sm-7">{{ shipment.shipmentCode }}</dd>
              <dt class="col-sm-5">Order</dt>
              <dd class="col-sm-7">{{ shipment.orderCode || shipment.orderId }}</dd>
              <dt class="col-sm-5">Company</dt>
              <dd class="col-sm-7">{{ shipment.companyName || shipment.companyId }}</dd>
              <dt class="col-sm-5">Vendor</dt>
              <dd class="col-sm-7">{{ shipment.vendorName }}</dd>
              <dt class="col-sm-5">Warehouse</dt>
              <dd class="col-sm-7">{{ shipment.warehouseName || shipment.warehouseId }}</dd>
              <dt class="col-sm-5">Delivery Address</dt>
              <dd class="col-sm-7">{{ shipment.shippingAddressLabel }}</dd>
              <dt class="col-sm-5">Status</dt>
              <dd class="col-sm-7">{{ shipment.shipmentStatus }}</dd>
              <dt class="col-sm-5">Courier</dt>
              <dd class="col-sm-7">{{ shipment.courierName }}</dd>
              <dt class="col-sm-5">Tracking</dt>
              <dd class="col-sm-7">{{ shipment.trackingNumber }}</dd>
              <dt class="col-sm-5">Dispatch Date</dt>
              <dd class="col-sm-7">{{ shipment.dispatchDate | date: 'mediumDate' }}</dd>
              <dt class="col-sm-5">Delivered Date</dt>
              <dd class="col-sm-7">{{ shipment.deliveredDate ? (shipment.deliveredDate | date: 'mediumDate') : 'Pending delivery' }}</dd>
              <dt class="col-sm-5">Notes</dt>
              <dd class="col-sm-7">{{ shipment.notes || 'No notes provided.' }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="col-lg-7 d-grid gap-3">
        <div class="card admin-card">
          <div class="card-body">
            <h5 class="mb-3">Shipment Actions</h5>
            <div class="d-grid gap-2">
              <a class="btn btn-outline-primary" [routerLink]="['/admin/shipments/tracking', shipment.id]">Open Tracking Timeline</a>
              <a class="btn btn-outline-dark" [routerLink]="['/admin/shipments', shipment.id, 'print']">Print Delivery Note</a>
            </div>
          </div>
        </div>

        <div class="card admin-card h-100">
          <div class="card-body">
            <h5 class="mb-3">Shipment Items</h5>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Variant</th>
                    <th>Order Item</th>
                    <th>Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let item of shipment.items">
                    <td>{{ item.productVariantName }}</td>
                    <td>{{ item.orderItemId }}</td>
                    <td>{{ item.quantity }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ShipmentDetailsComponent implements OnInit {
  shipment?: ShipmentRecord;

  constructor(private route: ActivatedRoute, private shipmentService: ShipmentService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.shipmentService.getShipmentById(id).subscribe((item) => (this.shipment = item));
    }
  }
}
