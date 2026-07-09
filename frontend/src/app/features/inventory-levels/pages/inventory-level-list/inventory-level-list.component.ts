import { Component, OnInit } from '@angular/core';

import { InventoryLevelRecord } from '../../inventory-level.model';
import { InventoryLevelService } from '../../inventory-level.service';

@Component({
  selector: 'app-inventory-level-list',
  templateUrl: './inventory-level-list.component.html',
  styleUrls: ['./inventory-level-list.component.css']
})
export class InventoryLevelListComponent implements OnInit {
  levels: InventoryLevelRecord[] = [];

  constructor(private inventoryLevelService: InventoryLevelService) {}

  ngOnInit(): void {
    this.inventoryLevelService.getInventoryLevels().subscribe((levels) => (this.levels = levels));
  }
}
