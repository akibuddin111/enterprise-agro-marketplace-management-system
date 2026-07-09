import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { SettingService } from '../../setting.service';
import { DiscountRecord } from '../../setting.model';

@Component({
  selector: 'app-discount-form',
  template: `
    <app-page-header
      title="Discounts"
      subtitle="Maintain contract or campaign discounts without collapsing them into order or invoice tables.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3" *ngFor="let item of discounts; let i = index">
            <div class="col-md-2">
              <label class="form-label">Code</label>
              <input class="form-control" [(ngModel)]="discounts[i].discountCode" [name]="'code' + i" />
            </div>
            <div class="col-md-3">
              <label class="form-label">Name</label>
              <input class="form-control" [(ngModel)]="discounts[i].name" [name]="'name' + i" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Type</label>
              <select class="form-select" [(ngModel)]="discounts[i].discountType" [name]="'type' + i">
                <option value="PERCENTAGE">PERCENTAGE</option>
                <option value="FIXED">FIXED</option>
              </select>
            </div>
            <div class="col-md-2">
              <label class="form-label">Value</label>
              <input class="form-control" type="number" [(ngModel)]="discounts[i].discountValue" [name]="'value' + i" />
            </div>
            <div class="col-md-1">
              <label class="form-label">Start</label>
              <input class="form-control" type="date" [(ngModel)]="discounts[i].startDate" [name]="'start' + i" />
            </div>
            <div class="col-md-1">
              <label class="form-label">End</label>
              <input class="form-control" type="date" [(ngModel)]="discounts[i].endDate" [name]="'end' + i" />
            </div>
            <div class="col-md-1">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="discounts[i].status" [name]="'status' + i">
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </div>
          </div>
        </form>

        <app-form-actions (save)="save()" (reset)="reset()" (cancel)="cancel()"></app-form-actions>
      </div>
    </div>
  `
})
export class DiscountFormComponent implements OnInit {
  discounts: DiscountRecord[] = [];

  constructor(private settingService: SettingService, private router: Router) {}

  ngOnInit(): void {
    this.reset();
  }

  save(): void {
    this.settingService.saveDiscount(this.discounts[0]).subscribe(() => this.router.navigate(['/admin/settings/dashboard']));
  }

  reset(): void {
    this.settingService.getDiscounts().subscribe((items) => (this.discounts = items.map((item) => ({ ...item }))));
  }

  cancel(): void {
    this.router.navigate(['/admin/settings/dashboard']);
  }
}
