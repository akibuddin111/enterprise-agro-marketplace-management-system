import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delivery-dialog',
  template: `
    <div class="modal fade" tabindex="-1" [ngClass]="{'show': visible}" style="display: none;">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Confirm Delivery</h5>
            <button type="button" class="btn-close" (click)="close()" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form #deliveryForm="ngForm">
              <div class="mb-3">
                <label for="receivedBy" class="form-label">Received By</label>
                <input
                  type="text"
                  class="form-control"
                  id="receivedBy"
                  [(ngModel)]="receivedBy"
                  [ngModelOptions]="{standalone: true}"
                  placeholder="Name of person who received the shipment"
                  required>
                <div class="form-text">Enter the recipient's name</div>
              </div>

              <div class="mb-3">
                <label for="condition" class="form-label">Delivery Condition</label>
                <select
                  class="form-select"
                  id="condition"
                  [(ngModel)]="condition"
                  [ngModelOptions]="{standalone: true}"
                  required>
                  <option value="">Select condition</option>
                  <option value="PERFECT">Perfect Condition</option>
                  <option value="GOOD">Good Condition</option>
                  <option value="DAMAGED">Damaged Packaging</option>
                  <option value="PARTIALLY_DAMAGED">Partially Damaged</option>
                  <option value="COMPLETELY_DAMAGED">Completely Damaged</option>
                </select>
              </div>

              <div class="mb-3">
                <label for="deliveredDate" class="form-label">Delivery Date</label>
                <input
                  type="date"
                  class="form-control"
                  id="deliveredDate"
                  [(ngModel)]="deliveredDate"
                  [ngModelOptions]="{standalone: true}"
                  [max]="maxDate">
              </div>

              <div class="mb-3">
                <label for="notes" class="form-label">Notes (Optional)</label>
                <textarea
                  class="form-control"
                  id="notes"
                  [(ngModel)]="notes"
                  [ngModelOptions]="{standalone: true}"
                  rows="3"
                  placeholder="Any additional delivery notes, issues, or observations"></textarea>
              </div>

              <div class="alert alert-info">
                <strong>Shipment:</strong> {{ shipmentCode }}<br>
                <strong>Tracking:</strong> {{ trackingNumber || 'Not assigned' }}
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close()">Cancel</button>
            <button
              type="button"
              class="btn btn-success"
              [disabled]="!receivedBy || !condition || loading"
              (click)="confirmDelivery()">
              <span *ngIf="loading">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </span>
              <span *ngIf="!loading">Confirm Delivery</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal backdrop -->
    <div class="modal-backdrop fade" [ngClass]="{'show': visible}" style="display: none;" (click)="close()"></div>
  `,
  styleUrls: ['./delivery-dialog.component.css']
})
export class DeliveryDialogComponent implements OnInit {
  @Input() shipmentId!: number;
  @Input() shipmentCode!: string;
  @Input() trackingNumber?: string;

  @Output() delivered = new EventEmitter<void>();

  visible = false;
  loading = false;
  receivedBy = '';
  condition = '';
  deliveredDate = '';
  notes = '';
  maxDate = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Set maximum date to today
    const today = new Date();
    this.maxDate = today.toISOString().split('T')[0];
    this.deliveredDate = this.maxDate; // Default to today
  }

  open(): void {
    this.visible = true;
    this.resetForm();
  }

  close(): void {
    this.visible = false;
    this.resetForm();
  }

  confirmDelivery(): void {
    if (!this.receivedBy || !this.condition) {
      return;
    }

    this.loading = true;

    const deliveryData = {
      receivedBy: this.receivedBy,
      condition: this.condition,
      deliveredDate: this.deliveredDate || undefined,
      notes: this.notes || undefined
    };

    this.http.patch(`/api/shipments/${this.shipmentId}/status`, {
      action: 'MARK_AS_DELIVERED',
      ...deliveryData
    }).subscribe({
      next: (response) => {
        console.log('Delivery confirmed successfully:', response);
        this.loading = false;
        this.close();
        this.delivered.emit();
      },
      error: (error) => {
        console.error('Error confirming delivery:', error);
        this.loading = false;
        // TODO: Show error message to user
      }
    });
  }

  resetForm(): void {
    this.receivedBy = '';
    this.condition = '';
    this.deliveredDate = this.maxDate;
    this.notes = '';
    this.loading = false;
  }
}
