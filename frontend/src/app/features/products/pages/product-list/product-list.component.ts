import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ProductRecord } from '../../product.model';
import { ProductService } from '../../product.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: ProductRecord[] = [];
  approvalStatusFilter = '';
  loading = false;
  error?: string;
  searchTerm = '';

  get filteredProducts(): ProductRecord[] {
    const search = this.searchTerm.trim().toLowerCase();
    return this.products.filter((product) => !search || [product.productName, product.productCode, product.vendorName, product.categoryName, product.subcategoryName, product.brandName].some((value) => (value || '').toLowerCase().includes(search)));
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  // Role-based navigation
  userRole = '';
  basePath = '';

  constructor(
    private productService: ProductService,
    private authShellService: AuthShellService,
    private router: Router,
    private alertService: SweetAlertService
  ) {
    // Determine base path based on user role
    this.userRole = this.authShellService.getUserType();
    if (this.userRole === 'VENDOR_ORGANIZATION') {
      this.basePath = '/supplier/products';
    } else if (this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF') {
      this.basePath = '/admin/products';
    } else {
      this.basePath = '/products';
    }
  }

  ngOnInit(): void {
    console.log('ProductListComponent initialized');
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = undefined;

    console.log('Loading products with filter:', this.approvalStatusFilter);

    this.productService
      .getProducts({ approvalStatus: this.approvalStatusFilter || undefined })
      .subscribe({
        next: (products) => {
          console.log('Products loaded:', products);
          this.products = products || [];
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading products:', err);
          this.error = 'Failed to load products';
          this.loading = false;
        }
      });
  }

  getDetailsUrl(productId: number): string {
    return `${this.basePath}/${productId}`;
  }

  getEditUrl(productId: number): string {
    return `${this.basePath}/edit/${productId}`;
  }

  getCreateUrl(): string {
    return `${this.basePath}/create`;
  }

  canEditProduct(product: ProductRecord): boolean {
    // Suppliers can only edit pending products
    if (this.userRole === 'VENDOR_ORGANIZATION') {
      return product.approvalStatus === 'PENDING';
    }
    // Admins can edit any product
    return this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF';
  }

  canDeleteProduct(product: ProductRecord): boolean {
    // Only admins can delete products
    return this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF';
  }

  deleteProduct(product: ProductRecord): void {
    const productId = product.id;
    if (!productId) return;

    this.alertService.confirmDelete(`Are you sure you want to delete "${product.productName}"?`).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.productService.deleteProduct(productId).subscribe({
        next: () => {
          alert('Product deleted successfully!');
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Failed to delete product: ' + error.message);
        }
      });
    });
  }
}
