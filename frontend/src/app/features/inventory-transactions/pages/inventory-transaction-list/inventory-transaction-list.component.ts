import { Component, OnInit } from '@angular/core';

import { InventoryTransactionRecord } from '../../inventory-transaction.model';
import { InventoryTransactionService } from '../../inventory-transaction.service';

@Component({
  selector: 'app-inventory-transaction-list',
  templateUrl: './inventory-transaction-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './inventory-transaction-list.component.css']
})
export class InventoryTransactionListComponent implements OnInit {
  transactions: InventoryTransactionRecord[] = [];
  searchTerm = '';
  selectedDirection = 'ALL';

  constructor(private inventoryTransactionService: InventoryTransactionService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.inventoryTransactionService.getTransactions().subscribe((transactions) => (this.transactions = transactions || []));
  }

  get filteredTransactions(): InventoryTransactionRecord[] {
    const search = this.searchTerm.toLowerCase();
    return this.transactions.filter((item) => (!search || [item.productName,item.variantCode,item.warehouseName,item.referenceType,item.referenceId,item.transactionType].some((v)=>(v||'').toLowerCase().includes(search))) && (this.selectedDirection==='ALL'||(this.selectedDirection==='IN'?item.quantityChange>=0:item.quantityChange<0)));
  }

  get totalStockIn(): number { return this.transactions.filter((item)=>item.quantityChange>0).reduce((sum,item)=>sum+item.quantityChange,0); }
  get totalStockOut(): number { return Math.abs(this.transactions.filter((item)=>item.quantityChange<0).reduce((sum,item)=>sum+item.quantityChange,0)); }
  get warehouseCount(): number { return new Set(this.transactions.map((item)=>item.warehouseId||item.warehouseName)).size; }
  formatStatus(status: string): string { return status.replace(/_/g,' '); }
}
