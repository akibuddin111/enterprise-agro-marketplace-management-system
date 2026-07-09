import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { InventoryTransactionListComponent } from './pages/inventory-transaction-list/inventory-transaction-list.component';
import { InventoryTransactionLogViewComponent } from './pages/inventory-transaction-log-view/inventory-transaction-log-view.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: InventoryTransactionListComponent },
  { path: 'log/:id', component: InventoryTransactionLogViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventoryTransactionsRoutingModule {}
