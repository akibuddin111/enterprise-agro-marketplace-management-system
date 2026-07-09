import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CompanyService } from '../../../companies/company.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { WarehouseRecord } from '../../warehouse.model';
import { WarehouseService } from '../../warehouse.service';

@Component({
  selector: 'app-warehouse-form',
  templateUrl: './warehouse-form.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './warehouse-form.component.css'
  ]
})
export class WarehouseFormComponent implements OnInit {
  warehouse: WarehouseRecord = this.createDefaultWarehouse();
  companies: Array<{ id?: number; companyName: string }> = [];
  isEditMode = false;
  private warehouseId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private warehouseService: WarehouseService,
    private companyService: CompanyService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.companyService.getCompanies().subscribe((companies) => {
      this.companies = companies;
      if (!this.isEditMode && !this.warehouse.companyId && companies.length) {
        this.warehouse.companyId = companies[0].id;
      }
    });

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.warehouseId = id;
      this.warehouseService.getWarehouseById(id).subscribe((warehouse) => {
        if (warehouse) {
          this.warehouse = { ...warehouse };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.warehouseId
      ? this.warehouseService.updateWarehouse(this.warehouseId, this.warehouse)
      : this.warehouseService.createWarehouse(this.warehouse);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Warehouse updated successfully.' : 'Warehouse created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/warehouses/list']));
      },
      error: () => {
        this.alertService.error('Unable to save warehouse. Please try again.');
      }
    });
  }

  reset(): void {
    if (this.isEditMode && this.warehouseId) {
      this.warehouseService.getWarehouseById(this.warehouseId).subscribe((warehouse) => {
        this.warehouse = warehouse ? { ...warehouse } : this.createDefaultWarehouse();
      });
      return;
    }

    this.warehouse = this.createDefaultWarehouse();
  }

  cancel(): void {
    this.router.navigate(['/admin/warehouses/list']);
  }

  private createDefaultWarehouse(): WarehouseRecord {
    return {
      warehouseCode: 'WH-DHAKA-01',
      companyId: undefined,
      warehouseName: 'Dhaka Central Warehouse',
      location: 'Tejgaon Industrial Area, Dhaka',
      status: 'ACTIVE'
    };
  }
}
