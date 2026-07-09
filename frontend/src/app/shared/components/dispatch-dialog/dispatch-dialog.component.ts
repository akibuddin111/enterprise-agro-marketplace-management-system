import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dispatch-dialog',
  template: `
    <div class="modal fade" tabindex="-1" [ngClass]="{'show': visible}" style="display: none;">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Dispatch Shipment</h5>
            <button type="button" class="btn-close" (click)="close()" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form #dispatchForm="ngForm">
              <div class="mb-3">
                <label for="courierName" class="form-label">Courier Name</label>
                <input
                  type="text"
                  class="form-control"
                  id="courierName"
                  [(ngModel)]="courierName"
                  [ngModelOptions]="{standalone: true}"
                  placeholder="e.g., Fedex, DHL, Pathao, Steadfast"
                  required>
                <div class="form-text">Enter the courier service name</div>
              </div>

              <div class="mb-3">
                <label for="trackingNumber" class="form-label">Tracking Number</label>
                <input
                  type="text"
                  class="form-control"
                  id="trackingNumber"
                  [(ngModel)]="trackingNumber"
                  [ngModelOptions]="{standalone: true}"
                  placeholder="Enter tracking number"
                  required>
                <div class="form-text">This will be used to track the shipment</div>
              </div>

              <div class="mb-3">
                <label for="estimatedDeliveryDate" class="form-label">Estimated Delivery Date</label>
                <input
                  type="date"
                  class="form-control"
                  id="estimatedDeliveryDate"
                  [(ngModel)]="estimatedDeliveryDate"
                  [ngModelOptions]="{standalone: true}"
                  [min]="minDate">
              </div>

              <div class="mb-3">
                <label for="notes" class="form-label">Notes (Optional)</label>
                <textarea
                  class="form-control"
                  id="notes"
                  [(ngModel)]="notes"
                  [ngModelOptions]="{standalone: true}"
                  rows="3"
                  placeholder="Any additional dispatch notes"></textarea>
              </div>

              <div class="alert alert-info">
                <strong>Shipment:</strong> {{ shipmentCode }}<br>
                <strong>Items:</strong> {{ itemCount }} items
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close()">Cancel</button>
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="!courierName || !trackingNumber || loading"
              (click)="submitDispatch()">
              <span *ngIf="loading">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </span>
              <span *ngIf="!loading">Dispatch Shipment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal backdrop -->
    <div class="modal-backdrop fade" [ngClass]="{'show': visible}" style="display: none;" (click)="close()"></div>
  `,
  styleUrls: ['./dispatch-dialog.component.css']
})
export class DispatchDialogComponent implements OnInit {
  @Input() shipmentId!: number;
  @Input() shipmentCode!: string;
  @Input() itemCount: number = 0;

  @Output() dispatched = new EventEmitter<void>();

  visible = false;
  loading = false;
  courierName = '';
  trackingNumber = '';
  estimatedDeliveryDate = '';
  notes = '';
  minDate = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Set minimum date to today
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  open(): void {
    this.visible = true;
    this.resetForm();
  }

  close(): void {
    this.visible = false;
    this.resetForm();
  }

  submitDispatch(): void {
    if (!this.courierName || !this.trackingNumber) {
      return;
    }

    this.loading = true;

    const dispatchData = {
      courierName: this.courierName,
      trackingNumber: this.trackingNumber,
      estimatedDeliveryDate: this.estimatedDeliveryDate || undefined,
      notes: this.notes || undefined
    };

    this.http.patch(`/api/shipments/${this.shipmentId}/status`, {
      action: 'DISPATCH',
      ...dispatchData
    }).subscribe({
      next: (response) => {
        console.log('Shipment dispatched successfully:', response);
        this.loading = false;
        this.close();
        this.dispatched.emit();
      },
      error: (error) => {
        console.error('Error dispatching shipment:', error);
        this.loading = false;
        // TODO: Show error message to user
      }
    });
  }

  resetForm(): void {
    this.courierName = '';
    this.trackingNumber = '';
    this.estimatedDeliveryDate = '';
    this.notes = '';
    this.loading = false;
  }
}
