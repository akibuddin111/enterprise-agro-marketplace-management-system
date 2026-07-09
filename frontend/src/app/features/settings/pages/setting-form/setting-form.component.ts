import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { SettingService } from '../../setting.service';
import { SystemSettingRecord } from '../../setting.model';

@Component({
  selector: 'app-setting-form',
  template: `
    <app-page-header
      title="General Settings"
      subtitle="Update platform-wide system settings that influence workflow and finance behavior.">
    </app-page-header>

    <div class="card admin-card">
      <div class="card-body">
        <form>
          <div class="row g-3" *ngFor="let item of settings; let i = index">
            <div class="col-md-4">
              <label class="form-label">Setting Key</label>
              <input class="form-control" [(ngModel)]="settings[i].settingKey" [name]="'settingKey' + i" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Setting Value</label>
              <input class="form-control" [(ngModel)]="settings[i].settingValue" [name]="'settingValue' + i" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Description</label>
              <input class="form-control" [(ngModel)]="settings[i].description" [name]="'description' + i" />
            </div>
          </div>
        </form>

        <app-form-actions (save)="save()" (reset)="reset()" (cancel)="cancel()"></app-form-actions>
      </div>
    </div>
  `
})
export class SettingFormComponent implements OnInit {
  settings: SystemSettingRecord[] = [];

  constructor(private settingService: SettingService, private router: Router) {}

  ngOnInit(): void {
    this.reset();
  }

  save(): void {
    this.settingService.saveSystemSetting(this.settings[0]).subscribe(() => this.router.navigate(['/admin/settings/dashboard']));
  }

  reset(): void {
    this.settingService.getSystemSettings().subscribe((items) => (this.settings = items.map((item) => ({ ...item }))));
  }

  cancel(): void {
    this.router.navigate(['/admin/settings/dashboard']);
  }
}
