import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { InventoryLevelRecord } from '../../inventory-level.model';
import { InventoryLevelService } from '../../inventory-level.service';
import { InventoryTransactionRecord } from '../../../inventory-transactions/inventory-transaction.model';
import { InventoryTransactionService } from '../../../inventory-transactions/inventory-transaction.service';

@Component({
  selector: 'app-inventory-dashboard',
  templateUrl: './inventory-dashboard.component.html',
  styleUrls: ['./inventory-dashboard.component.css']
})
export class InventoryDashboardComponent implements OnInit {
  inventoryLevels: InventoryLevelRecord[] = [];
  recentTransactions: InventoryTransactionRecord[] = [];
  loadingInventory = true;
  loadingTransactions = true;

  // Summary statistics
  totalProducts = 0;
  lowStockProducts = 0;
  outOfStockProducts = 0;
  totalStockValue = 0;
  todayStockChanges = 0;

  constructor(
    private inventoryLevelService: InventoryLevelService,
    private inventoryTransactionService: InventoryTransactionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadInventoryData();
  }

  loadInventoryData(): void {
    // Load current inventory levels
    this.inventoryLevelService.getInventoryLevels().subscribe({
      next: (inventory) => {
        this.inventoryLevels = inventory || [];
        this.calculateInventorySummary();
        this.loadingInventory = false;
      },
      error: (err) => {
        console.error('Error loading inventory levels:', err);
        this.loadingInventory = false;
      }
    });

    // Load recent inventory transactions
    this.inventoryTransactionService.getTransactions().subscribe({
      next: (transactions) => {
        this.recentTransactions = (transactions || []).slice(0, 10); // Show last 10 transactions
        this.calculateTodayStockChanges();
        this.loadingTransactions = false;
      },
      error: (err) => {
        console.error('Error loading inventory transactions:', err);
        this.loadingTransactions = false;
      }
    });
  }

  calculateInventorySummary(): void {
    this.totalProducts = this.inventoryLevels.length;
    this.lowStockProducts = this.inventoryLevels.filter(
      item => item.availableQty > 0 && item.availableQty <= item.reorderLevel
    ).length;
    this.outOfStockProducts = this.inventoryLevels.filter(
      item => item.availableQty === 0
    ).length;

    // Calculate total stock value (simplified calculation)
    this.totalStockValue = this.inventoryLevels.reduce((sum, item) => {
      // Assuming average price of 1000 per unit for demo
      return sum + (item.availableQty * 1000);
    }, 0);
  }

  calculateTodayStockChanges(): void {
    const today = new Date().toDateString();
    this.todayStockChanges = this.recentTransactions.filter(
      transaction => {
        const transactionDate = new Date(transaction.createdAt || '').toDateString();
        return transactionDate === today;
      }
    ).length;
  }

  getStockStatusClass(inventory: InventoryLevelRecord): string {
    if (inventory.availableQty === 0) return 'out-of-stock';
    if (inventory.availableQty <= inventory.reorderLevel) return 'low-stock';
    return 'in-stock';
  }

  getStockStatusText(inventory: InventoryLevelRecord): string {
    if (inventory.availableQty === 0) return 'Out of Stock';
    if (inventory.availableQty <= inventory.reorderLevel) return 'Low Stock';
    return 'In Stock';
  }

  getTransactionTypeBadge(transactionType: string): string {
    switch (transactionType) {
      case 'INBOUND':
      case 'STOCK_ADDITION':
        return 'bg-success-subtle text-success';
      case 'OUTBOUND':
      case 'SALE':
      case 'ORDER_FULFILLMENT':
        return 'bg-danger-subtle text-danger';
      case 'RESERVATION':
        return 'bg-warning-subtle text-warning';
      case 'TRANSFER':
        return 'bg-info-subtle text-info';
      case 'ADJUSTMENT':
        return 'bg-secondary-subtle text-secondary';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  }

  getTransactionTypeIcon(transactionType: string): string {
    switch (transactionType) {
      case 'INBOUND':
      case 'STOCK_ADDITION':
        return 'bi-arrow-down-circle';
      case 'OUTBOUND':
      case 'SALE':
      case 'ORDER_FULFILLMENT':
        return 'bi-arrow-up-circle';
      case 'RESERVATION':
        return 'bi-bookmark';
      case 'TRANSFER':
        return 'bi-arrow-left-right';
      case 'ADJUSTMENT':
        return 'bi-sliders';
      default:
        return 'bi-question-circle';
    }
  }

  formatQuantityChange(change: number): string {
    return change > 0 ? `+${change}` : `${change}`;
  }

  getQuantityChangeClass(change: number): string {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-danger';
    return 'text-secondary';
  }

  navigateToTransactions(): void {
    this.router.navigate(['/admin/inventory-transactions']);
  }

  navigateToProducts(): void {
    this.router.navigate(['/admin/products/list']);
  }

  refreshData(): void {
    this.loadingInventory = true;
    this.loadingTransactions = true;
    this.loadInventoryData();
  }

  getLowStockPercentage(inventory: InventoryLevelRecord): number {
    if (inventory.reorderLevel === 0) return 0;
    return Math.min(100, Math.round((inventory.availableQty / inventory.reorderLevel) * 100));
  }
}
