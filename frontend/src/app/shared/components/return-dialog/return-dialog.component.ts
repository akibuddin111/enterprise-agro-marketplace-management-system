import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-return-dialog',
  template: `
    <div class="modal fade" tabindex="-1" [ngClass]="{'show': visible}" style="display: none;">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-warning text-dark">
            <h5 class="modal-title">Process Return</h5>
            <button type="button" class="btn-close" (click)="close()" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form #returnForm="ngForm">
              <div class="alert alert-warning">
                <strong>Warning:</strong> You are about to process a return for this shipment.
              </div>

              <div class="mb-3">
                <label for="returnReason" class="form-label">Return Reason</label>
                <select
                  class="form-select"
                  id="returnReason"
                  [(ngModel)]="returnReason"
                  [ngModelOptions]="{standalone: true}"
                  required>
                  <option value="">Select return reason</option>
                  <option value="DAMAGED">Damaged during shipping</option>
                  <option value="WRONG_ADDRESS">Wrong address provided</option>
                  <option value="CUSTOMER_REFUSED">Customer refused delivery</option>
                  <option value="LATE_DELIVERY">Delivery too late</option>
                  <option value="PRODUCT_ISSUE">Product quality issue</option>
                  <option value="OTHER">Other reason</option>
                </select>
              </div>

              <div class="mb-3">
                <label for="returnDate" class="form-label">Return Date</label>
                <input
                  type="date"
                  class="form-control"
                  id="returnDate"
                  [(ngModel)]="returnDate"
                  [ngModelOptions]="{standalone: true}"
                  [max]="maxDate">
              </div>

              <div class="mb-3">
                <label for="notes" class="form-label">Additional Notes</label>
                <textarea
                  class="form-control"
                  id="notes"
                  [(ngModel)]="notes"
                  [ngModelOptions]="{standalone: true}"
                  rows="4"
                  placeholder="Provide detailed explanation of the return reason..."
                  required></textarea>
              </div>

              <div class="alert alert-info">
                <strong>Shipment:</strong> {{ shipmentCode }}<br>
                <strong>Current Status:</strong> {{ currentStatus }}<br>
                <strong>Tracking:</strong> {{ trackingNumber || 'Not assigned' }}
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close()">Cancel</button>
            <button
              type="button"
              class="btn btn-warning"
              [disabled]="!returnReason || !notes || loading"
              (click)="processReturn()">
              <span *ngIf="loading">
                <span class="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </span>
              <span *ngIf="!loading">Process Return</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal backdrop -->
    <div class="modal-backdrop fade" [ngClass]="{'show': visible}" style="display: none;" (click)="close()"></div>
  `,
  styleUrls: ['./return-dialog.component.css']
})
export class ReturnDialogComponent implements OnInit {
  @Input() shipmentId!: number;
  @Input() shipmentCode!: string;
  @Input() currentStatus?: string;
  @Input() trackingNumber?: string;

  @Output() returned = new EventEmitter<void>();

  visible = false;
  loading = false;
  returnReason = '';
  returnDate = '';
  notes = '';
  maxDate = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Set maximum date to today
    const today = new Date();
    this.maxDate = today.toISOString().split('T')[0];
    this.returnDate = this.maxDate; // Default to today
  }

  open(): void {
    this.visible = true;
    this.resetForm();
  }

  close(): void {
    this.visible = false;
    this.resetForm();
  }

  processReturn(): void {
    if (!this.returnReason || !this.notes) {
      return;
    }

    this.loading = true;

    const returnData = {
      returnReason: this.returnReason,
      returnDate: this.returnDate || undefined,
      notes: this.notes
    };

    this.http.patch(`/api/shipments/${this.shipmentId}/status`, {
      action: 'PROCESS_RETURN',
      ...returnData
    }).subscribe({
      next: (response) => {
        console.log('Return processed successfully:', response);
        this.loading = false;
        this.close();
        this.returned.emit();
      },
      error: (error) => {
        console.error('Error processing return:', error);
        this.loading = false;
        // TODO: Show error message to user
      }
    });
  }

  resetForm(): void {
    this.returnReason = '';
    this.returnDate = this.maxDate;
    this.notes = '';
    this.loading = false;
  }
}
