import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-buyer-dashboard',
  template: `
    <app-page-header
      title="Buyer Dashboard"
      subtitle="Welcome to your buyer dashboard">
    </app-page-header>

    <div class="row g-4">
      <div class="col-md-3">
        <div class="card text-center">
          <div class="card-body">
            <h3 class="card-title text-primary">12</h3>
            <p class="card-text">Active Orders</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card text-center">
          <div class="card-body">
            <h3 class="card-title text-success">8</h3>
            <p class="card-text">Completed Orders</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card text-center">
          <div class="card-body">
            <h3 class="card-title text-warning">3</h3>
            <p class="card-text">Pending Payments</p>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card text-center">
          <div class="card-body">
            <h3 class="card-title text-info">5</h3>
            <p class="card-text">Quotations</p>
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-4">
      <div class="card-header">
        <h5 class="mb-0">Quick Actions</h5>
      </div>
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-3">
            <a class="btn btn-primary w-100" routerLink="/buyer/products">
              <i class="bi bi-shop"></i> Browse Products
            </a>
          </div>
          <div class="col-md-3">
            <a class="btn btn-success w-100" routerLink="/buyer/orders">
              <i class="bi bi-bag-check"></i> My Orders
            </a>
          </div>
          <div class="col-md-3">
            <a class="btn btn-warning w-100" routerLink="/buyer/quotations">
              <i class="bi bi-file-earmark-text"></i> My Quotations
            </a>
          </div>
          <div class="col-md-3">
            <a class="btn btn-info w-100" routerLink="/buyer/cart">
              <i class="bi bi-cart"></i> Shopping Cart
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BuyerDashboardComponent {}