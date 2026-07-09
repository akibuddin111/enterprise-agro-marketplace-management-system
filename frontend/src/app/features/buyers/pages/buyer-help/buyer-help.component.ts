import { Component } from '@angular/core';

@Component({
  selector: 'app-buyer-help',
  template: `
    <app-page-header
      title="Help Center"
      subtitle="Find answers and get support">
    </app-page-header>

    <div class="row g-4">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h6 class="mb-0"><i class="bi bi-book"></i> Documentation</h6>
          </div>
          <div class="card-body">
            <ul class="list-unstyled">
              <li><a href="#" class="text-decoration-none">Getting Started Guide</a></li>
              <li><a href="#" class="text-decoration-none">How to Order Products</a></li>
              <li><a href="#" class="text-decoration-none">Payment Methods</a></li>
              <li><a href="#" class="text-decoration-none">Shipping Information</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h6 class="mb-0"><i class="bi bi-headset"></i> Support</h6>
          </div>
          <div class="card-body">
            <div class="alert alert-info">
              <strong>Need Help?</strong><br>
              Contact our support team:<br>
              Email: support@krishisheba.com<br>
              Phone: +880 1234-567890
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BuyerHelpComponent {}