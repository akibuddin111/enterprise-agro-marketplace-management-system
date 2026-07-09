import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { InventoryTransactionRecord } from '../../inventory-transaction.model';
import { InventoryTransactionService } from '../../inventory-transaction.service';

@Component({
  selector: 'app-inventory-transaction-log-view',
  templateUrl: './inventory-transaction-log-view.component.html',
  styleUrls: ['./inventory-transaction-log-view.component.css']
})
export class InventoryTransactionLogViewComponent implements OnInit {
  transaction?: InventoryTransactionRecord;
  loading = true;
  errorMessage = '';
  private transactionId = 0;

  constructor(private route: ActivatedRoute, private inventoryTransactionService: InventoryTransactionService) {}

  ngOnInit(): void {
    this.transactionId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadTransaction();
  }

  loadTransaction(): void {
    if (!this.transactionId) {
      this.errorMessage = 'Transaction record could not be found.';
      this.loading = false;
      return;
    }

    this.loading = !this.transaction;
    this.errorMessage = '';
    this.inventoryTransactionService.getTransactionById(this.transactionId).subscribe({
      next: (transaction) => {
        this.transaction = transaction;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Unable to load transaction log.';
      }
    });
  }

  get movementDirection(): string {
    if (!this.transaction) {
      return '';
    }
    return this.transaction.quantityChange >= 0 ? 'Stock added to inventory' : 'Stock removed from inventory';
  }

  get movementText(): string {
    if (!this.transaction) {
      return '';
    }
    return this.transaction.quantityChange >= 0
      ? 'Inventory increased by this transaction.'
      : 'Inventory decreased by this transaction.';
  }

  getBeforeBarWidth(transaction: InventoryTransactionRecord): number {
    const max = Math.max(transaction.beforeQuantity, transaction.afterQuantity, 1);
    return (transaction.beforeQuantity / max) * 100;
  }

  getAfterBarWidth(transaction: InventoryTransactionRecord): number {
    const max = Math.max(transaction.beforeQuantity, transaction.afterQuantity, 1);
    return (transaction.afterQuantity / max) * 100;
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }
}
