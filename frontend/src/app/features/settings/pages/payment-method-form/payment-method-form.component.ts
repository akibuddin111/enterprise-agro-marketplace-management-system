import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { SettingService } from '../../setting.service';
import { ConfigPaymentMethodRecord } from '../../setting.model';

@Component({
  selector: 'app-payment-method-form',
  template: `
    <app-page-header
      title="Payment Methods"
      subtitle="Manage enterprise payment methods available for invoice settlement.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3" *ngFor="let item of methods; let i = index">
            <div class="col-md-3">
              <label class="form-label">Method Code</label>
              <input class="form-control" [(ngModel)]="methods[i].methodCode" [name]="'methodCode' + i" />
            </div>
            <div class="col-md-3">
              <label class="form-label">Name</label>
              <input class="form-control" [(ngModel)]="methods[i].name" [name]="'name' + i" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Description</label>
              <input class="form-control" [(ngModel)]="methods[i].description" [name]="'description' + i" />
            </div>
            <div class="col-md-2">
              <label class="form-label">Status</label>
              <select class="form-select" [(ngModel)]="methods[i].status" [name]="'status' + i">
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
export class PaymentMethodFormComponent implements OnInit {
  methods: ConfigPaymentMethodRecord[] = [];

  constructor(private settingService: SettingService, private router: Router) {}

  ngOnInit(): void {
    this.reset();
  }

  save(): void {
    this.settingService.savePaymentMethod(this.methods[0]).subscribe(() => this.router.navigate(['/admin/settings/dashboard']));
  }

  reset(): void {
    this.settingService.getPaymentMethods().subscribe((items) => (this.methods = items.map((item) => ({ ...item }))));
  }

  cancel(): void {
    this.router.navigate(['/admin/settings/dashboard']);
  }
}
