import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ShipmentRecord } from '../../shipment.model';
import { ShipmentService } from '../../shipment.service';

@Component({
  selector: 'app-shipment-tracking',
  template: `
    <app-page-header
      title="Shipment Tracking"
      subtitle="Follow the shipment status history independently from the order status lifecycle.">
    </app-page-header>

    <div class="row g-3" *ngIf="shipment">
      <div class="col-lg-4">
        <div class="card admin-card h-100">
          <div class="card-body">
            <h5 class="mb-3">{{ shipment.shipmentCode }}</h5>
            <dl class="row mb-0">
              <dt class="col-sm-5">Status</dt>
              <dd class="col-sm-7">{{ shipment.shipmentStatus }}</dd>
              <dt class="col-sm-5">Courier</dt>
              <dd class="col-sm-7">{{ shipment.courierName || 'N/A' }}</dd>
              <dt class="col-sm-5">Tracking</dt>
              <dd class="col-sm-7">{{ shipment.trackingNumber || 'N/A' }}</dd>
              <dt class="col-sm-5">Dispatch</dt>
              <dd class="col-sm-7">{{ shipment.dispatchDate | date: 'mediumDate' }}</dd>
              <dt class="col-sm-5">ETA</dt>
              <dd class="col-sm-7">{{ shipment.estimatedDeliveryDate | date: 'mediumDate' }}</dd>
            </dl>
          </div>
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card admin-card">
          <div class="card-body">
            <div class="timeline">
              <div class="timeline-item" *ngFor="let event of shipment.trackingHistory">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                  <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
                    <div>
                      <strong>{{ event.newStatus }}</strong>
                      <div class="text-muted small" *ngIf="event.oldStatus">From {{ event.oldStatus }}</div>
                    </div>
                    <small class="text-muted">{{ event.changedAt | date: 'medium' }}</small>
                  </div>
                  <div class="text-muted">{{ event.changedBy }}</div>
                  <p class="mb-0">{{ event.remarks }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .timeline-item {
        display: flex;
        gap: 1rem;
        position: relative;
        padding-bottom: 1.5rem;
      }

      .timeline-item:not(:last-child)::after {
        content: '';
        position: absolute;
        left: 5px;
        top: 1.25rem;
        bottom: -0.25rem;
        width: 2px;
        background: #dbe4ef;
      }

      .timeline-marker {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #198754;
        margin-top: 0.35rem;
        flex: 0 0 12px;
        position: relative;
        z-index: 1;
      }

      .timeline-content {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 0.9rem 1rem;
        width: 100%;
      }
    `
  ]
})
export class ShipmentTrackingComponent implements OnInit {
  shipment?: ShipmentRecord;

  constructor(private route: ActivatedRoute, private shipmentService: ShipmentService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.shipmentService.getShipmentById(id).subscribe((item) => (this.shipment = item));
    }
  }
}
