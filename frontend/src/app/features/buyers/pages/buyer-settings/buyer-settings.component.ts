import { Component } from '@angular/core';

@Component({
  selector: 'app-buyer-settings',
  template: `
    <app-page-header
      title="Settings"
      subtitle="Manage your account settings">
    </app-page-header>

    <div class="card">
      <div class="card-body">
        <div class="alert alert-info">
          <i class="bi bi-info-circle"></i>
          Settings feature coming soon.
        </div>
        <p>This page will allow you to:</p>
        <ul>
          <li>Update profile information</li>
          <li>Change password</li>
          <li>Manage notification preferences</li>
          <li>Configure account settings</li>
        </ul>
      </div>
    </div>
  `
})
export class BuyerSettingsComponent {}