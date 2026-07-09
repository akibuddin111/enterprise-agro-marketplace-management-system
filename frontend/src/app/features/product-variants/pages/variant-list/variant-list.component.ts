import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductVariantRecord } from '../../product-variant.model';
import { ProductVariantService } from '../../product-variant.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';

@Component({
  selector: 'app-variant-list',
  templateUrl: './variant-list.component.html',
  styleUrls: ['./variant-list.component.css']
})
export class VariantListComponent implements OnInit {
  productId?: number;
  variants: ProductVariantRecord[] = [];
  loading = false;

  // Role-based navigation
  userRole = '';
  basePath = '';

  constructor(
    private route: ActivatedRoute,
    private productVariantService: ProductVariantService,
    private authShellService: AuthShellService,
    private router: Router
  ) {
    // Determine base path based on user role
    this.userRole = this.authShellService.getUserType();
    if (this.userRole === 'VENDOR_ORGANIZATION') {
      this.basePath = '/supplier/product-variants';
    } else if (this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF') {
      this.basePath = '/admin/product-variants';
    } else {
      this.basePath = '/product-variants';
    }
  }

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('productId')) || undefined;
    if (this.productId) {
      this.loadVariants();
    }
  }

  loadVariants(): void {
    if (!this.productId) return;

    this.loading = true;
    this.productVariantService.getVariants(this.productId).subscribe({
      next: (variants) => {
        this.variants = variants || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading variants:', error);
        this.loading = false;
      }
    });
  }

  getCreateUrl(): string {
    return this.productId ? `${this.basePath}/create/${this.productId}` : '';
  }

  getEditUrl(variantId: number): string {
    return `${this.basePath}/edit/${variantId}`;
  }

  getAttributesUrl(variantId: number): string {
    return `${this.basePath}/attributes/${variantId}`;
  }

  canEditVariant(): boolean {
    // Suppliers can edit variants for their pending products
    // Admins can edit any variant
    return this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF' || this.userRole === 'VENDOR_ORGANIZATION';
  }

  canManageVariants(): boolean {
    // Both suppliers and admins can manage variants
    return this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF' || this.userRole === 'VENDOR_ORGANIZATION';
  }

  navigateBack(): void {
    if (this.userRole === 'VENDOR_ORGANIZATION') {
      this.router.navigate(['/supplier/products', this.productId]);
    } else if (this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF') {
      this.router.navigate(['/admin/products', this.productId]);
    } else {
      this.router.navigate(['/products', this.productId]);
    }
  }
}
