import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { InventoryTransactionListComponent } from './pages/inventory-transaction-list/inventory-transaction-list.component';
import { InventoryTransactionLogViewComponent } from './pages/inventory-transaction-log-view/inventory-transaction-log-view.component';
import { InventoryTransactionsRoutingModule } from './inventory-transactions-routing.module';

@NgModule({
  declarations: [InventoryTransactionListComponent, InventoryTransactionLogViewComponent],
  imports: [SharedModule, InventoryTransactionsRoutingModule]
})
export class InventoryTransactionsModule {}
