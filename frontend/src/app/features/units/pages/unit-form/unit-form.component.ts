import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { UnitRecord } from '../../unit.model';
import { UnitService } from '../../unit.service';

@Component({
  selector: 'app-unit-form',
  templateUrl: './unit-form.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './unit-form.component.css'
  ]
})
export class UnitFormComponent implements OnInit {
  unit: UnitRecord = this.createDefaultUnit();
  isEditMode = false;
  private unitId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private unitService: UnitService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.unitId = id;
      this.unitService.getUnitById(id).subscribe((unit) => {
        if (unit) {
          this.unit = { ...unit };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.unitId
      ? this.unitService.updateUnit(this.unitId, this.unit)
      : this.unitService.createUnit(this.unit);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Unit updated successfully.' : 'Unit created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/units/list']));
      },
      error: () => this.alertService.error('Unable to save unit. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.unitId) {
      this.unitService.getUnitById(this.unitId).subscribe((unit) => {
        this.unit = unit ? { ...unit } : this.createDefaultUnit();
      });
      return;
    }

    this.unit = this.createDefaultUnit();
  }

  cancel(): void {
    this.router.navigate(['/admin/units/list']);
  }

  private createDefaultUnit(): UnitRecord {
    return {
      unitCode: 'UNIT-KG',
      unitName: 'Kilogram',
      shortName: 'kg',
      description: 'Standard metric unit for product weight.',
      status: 'ACTIVE'
    };
  }
}
