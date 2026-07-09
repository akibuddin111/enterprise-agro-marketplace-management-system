import { Component, OnInit } from '@angular/core';

import { UnitRecord } from '../../unit.model';
import { UnitService } from '../../unit.service';

@Component({
  selector: 'app-unit-list',
  templateUrl: './unit-list.component.html',
  styleUrls: ['./unit-list.component.css']
})
export class UnitListComponent implements OnInit {
  units: UnitRecord[] = [];

  constructor(private unitService: UnitService) {}

  ngOnInit(): void {
    this.unitService.getUnits().subscribe((units) => (this.units = units));
  }
}
