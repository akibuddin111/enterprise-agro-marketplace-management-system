import { Component } from '@angular/core';

@Component({
  selector: 'app-buyer-company-profile',
  template: `
    <app-page-header
      title="Company Profile"
      subtitle="Manage your company information">
    </app-page-header>

    <div class="card">
      <div class="card-body">
        <div class="alert alert-info">
          <i class="bi bi-info-circle"></i>
          Company profile management feature coming soon.
        </div>
        <p>This page will allow you to:</p>
        <ul>
          <li>Update company information</li>
          <li>Manage company documents</li>
          <li>View company details</li>
          <li>Manage billing information</li>
        </ul>
      </div>
    </div>
  `
})
export class BuyerCompanyProfileComponent {}