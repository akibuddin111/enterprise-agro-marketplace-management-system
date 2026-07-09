import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { InventoryLevelRecord } from '../../inventory-level.model';
import { InventoryLevelService } from '../../inventory-level.service';

@Component({
  selector: 'app-inventory-level-details',
  templateUrl: './inventory-level-details.component.html',
  styleUrls: ['./inventory-level-details.component.css']
})
export class InventoryLevelDetailsComponent implements OnInit {
  level?: InventoryLevelRecord;

  constructor(private route: ActivatedRoute, private inventoryLevelService: InventoryLevelService) {}

  ngOnInit(): void {
    const inventoryLevelId = Number(this.route.snapshot.paramMap.get('id'));
    if (inventoryLevelId) {
      this.inventoryLevelService.getInventoryLevelById(inventoryLevelId).subscribe((level) => (this.level = level));
    }
  }
}
