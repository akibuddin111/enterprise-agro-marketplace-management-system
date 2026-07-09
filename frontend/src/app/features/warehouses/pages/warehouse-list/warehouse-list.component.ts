import { Component, OnInit } from '@angular/core';

import { WarehouseRecord } from '../../warehouse.model';
import { WarehouseService } from '../../warehouse.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

@Component({
  selector: 'app-warehouse-list',
  templateUrl: './warehouse-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './warehouse-list.component.css']
})
export class WarehouseListComponent implements OnInit {
  warehouses: WarehouseRecord[] = [];
  loading = false;
  errorMessage = '';
  deleteErrorMessage = '';
  searchTerm = '';
  selectedStatus = 'ALL';

  get filteredWarehouses(): WarehouseRecord[] {
    const search = this.searchTerm.trim().toLowerCase();
    return this.warehouses.filter((warehouse) => (!search || [warehouse.warehouseName, warehouse.warehouseCode, warehouse.companyName, warehouse.location].some((value) => String(value || '').toLowerCase().includes(search))) && (this.selectedStatus === 'ALL' || warehouse.status === this.selectedStatus));
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  constructor(
    private warehouseService: WarehouseService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadWarehouses();
  }

  loadWarehouses(): void {
    this.loading = true;
    this.errorMessage = '';

    this.warehouseService.getWarehouses().subscribe({
      next: (warehouses) => {
        this.warehouses = warehouses;
        this.loading = false;
      },
      error: () => {
        this.warehouses = [];
        this.errorMessage = 'Unable to load warehouses. Please try again.';
        this.loading = false;
      }
    });
  }

  deleteWarehouse(warehouse: WarehouseRecord): void {
    const warehouseId = warehouse.id;
    if (!warehouseId) {
      return;
    }

    this.alertService.confirmDelete(`Delete warehouse ${warehouse.warehouseName}?`).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.deleteErrorMessage = '';
      this.warehouseService.deleteWarehouse(warehouseId).subscribe({
        next: () => this.loadWarehouses(),
        error: () => {
          this.deleteErrorMessage = 'Unable to delete warehouse. Please try again.';
        }
      });
    });
  }
}
