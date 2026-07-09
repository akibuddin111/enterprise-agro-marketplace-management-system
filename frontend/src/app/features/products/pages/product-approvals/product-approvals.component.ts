import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ProductService } from '../../product.service';
import { ProductRecord } from '../../product.model';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

@Component({
  selector: 'app-product-approvals',
  templateUrl: './product-approvals.component.html',
  styleUrls: ['./product-approvals.component.css']
})
export class ProductApprovalsComponent implements OnInit {
  products: ProductRecord[] = [];
  filteredProducts: ProductRecord[] = [];
  loading = true;
  processing = false;
  currentFilter: 'PENDING' | 'APPROVED' | 'REJECTED' = 'PENDING';

  pendingCount = 0;
  approvedCount = 0;
  rejectedCount = 0;
  totalCount = 0;

  constructor(
    private productService: ProductService,
    private router: Router,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadPendingProducts();
  }

  loadPendingProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.updateCounts();
        this.applyFilter();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  setFilter(filter: 'PENDING' | 'APPROVED' | 'REJECTED'): void {
    this.currentFilter = filter;
    this.applyFilter();
  }

  applyFilter(): void {
    this.filteredProducts = this.products.filter(p => p.approvalStatus === this.currentFilter);
  }

  updateCounts(): void {
    this.pendingCount = this.products.filter(p => p.approvalStatus === 'PENDING').length;
    this.approvedCount = this.products.filter(p => p.approvalStatus === 'APPROVED').length;
    this.rejectedCount = this.products.filter(p => p.approvalStatus === 'REJECTED').length;
    this.totalCount = this.products.length;
  }

  approveProduct(productId: number): void {
    this.alertService.confirm('Are you sure you want to approve this product?').then((result) => {
      if (!result.isConfirmed) return;

      this.processing = true;
      this.productService.approveProduct(productId).subscribe({
        next: () => {
          alert('Product approved successfully!');
          this.loadPendingProducts();
          this.processing = false;
        },
        error: (error) => {
          console.error('Error approving product:', error);
          alert('Failed to approve product: ' + error.message);
          this.processing = false;
        }
      });
    });
  }

  rejectProduct(productId: number): void {
    this.alertService.confirm('Are you sure you want to reject this product?').then((result) => {
      if (!result.isConfirmed) return;

      this.processing = true;
      this.productService.rejectProduct(productId).subscribe({
        next: () => {
          alert('Product rejected successfully!');
          this.loadPendingProducts();
          this.processing = false;
        },
        error: (error) => {
          console.error('Error rejecting product:', error);
          alert('Failed to reject product: ' + error.message);
          this.processing = false;
        }
      });
    });
  }

  viewProduct(productId: number): void {
    this.router.navigate(['/admin/products', productId]);
  }
}
