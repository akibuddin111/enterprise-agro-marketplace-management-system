import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { SettingService } from '../../setting.service';
import { TaxRuleRecord } from '../../setting.model';

@Component({
  selector: 'app-tax-rule-form',
  template: `
    <app-page-header
      title="Tax Rules"
      subtitle="Configure tax rules used by quotation, order, invoice, and payment views.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3" *ngFor="let item of taxRules; let i = index">
            <div class="col-md-3">
              <label class="form-label">Rule Name</label>
              <input class="form-control" [(ngModel)]="taxRules[i].ruleName" [name]="'ruleName' + i" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Rate</label>
              <input class="form-control" type="number" [(ngModel)]="taxRules[i].rate" [name]="'rate' + i" />
            </div>
            <div class="col-md-3">
              <label class="form-label">Applicable From</label>
              <input class="form-control" type="date" [(ngModel)]="taxRules[i].applicableFrom" [name]="'from' + i" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Applicable To</label>
              <input class="form-control" type="date" [(ngModel)]="taxRules[i].applicableTo" [name]="'to' + i" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="taxRules[i].status" [name]="'status' + i">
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
export class TaxRuleFormComponent implements OnInit {
  taxRules: TaxRuleRecord[] = [];

  constructor(private settingService: SettingService, private router: Router) {}

  ngOnInit(): void {
    this.reset();
  }

  save(): void {
    this.settingService.saveTaxRule(this.taxRules[0]).subscribe(() => this.router.navigate(['/admin/settings/dashboard']));
  }

  reset(): void {
    this.settingService.getTaxRules().subscribe((items) => (this.taxRules = items.map((item) => ({ ...item }))));
  }

  cancel(): void {
    this.router.navigate(['/admin/settings/dashboard']);
  }
}
