import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { WarehouseRecord } from '../../warehouse.model';
import { WarehouseService } from '../../warehouse.service';

@Component({
  selector: 'app-warehouse-details',
  templateUrl: './warehouse-details.component.html',
  styleUrls: ['./warehouse-details.component.css']
})
export class WarehouseDetailsComponent implements OnInit {
  warehouse?: WarehouseRecord;

  constructor(private route: ActivatedRoute, private warehouseService: WarehouseService) {}

  ngOnInit(): void {
    const warehouseId = Number(this.route.snapshot.paramMap.get('id'));
    if (warehouseId) {
      this.warehouseService.getWarehouseById(warehouseId).subscribe((warehouse) => (this.warehouse = warehouse));
    }
  }
}
