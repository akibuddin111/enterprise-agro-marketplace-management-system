import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductVariantRecord } from '../../product-variant.model';
import { ProductVariantService } from '../../product-variant.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';

@Component({
  selector: 'app-variant-form',
  templateUrl: './variant-form.component.html',
  styleUrls: ['./variant-form.component.css']
})
export class VariantFormComponent implements OnInit {
  variant: ProductVariantRecord = this.createDefaultVariant();
  isEditMode = false;
  private variantId?: number;

  // Role-based navigation
  userRole = '';
  basePath = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productVariantService: ProductVariantService,
    private authShellService: AuthShellService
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
    const editId = Number(this.route.snapshot.paramMap.get('id'));
    const productId = Number(this.route.snapshot.paramMap.get('productId'));

    if (productId) {
      this.variant.productId = productId;
    }

    if (editId) {
      this.isEditMode = true;
      this.variantId = editId;
      this.productVariantService.getVariantById(editId).subscribe((variant) => {
        if (variant) {
          this.variant = { ...variant };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.variantId
      ? this.productVariantService.updateVariant(this.variantId, this.variant)
      : this.productVariantService.createVariant(this.variant);

    request$.subscribe((variant) => {
      const variantListUrl = `${this.basePath}/list/${variant.productId || this.variant.productId}`;
      this.router.navigate([variantListUrl]);
    });
  }

  reset(): void {
    if (this.isEditMode && this.variantId) {
      this.productVariantService.getVariantById(this.variantId).subscribe((variant) => {
        this.variant = variant ? { ...variant } : this.createDefaultVariant();
      });
      return;
    }

    const preservedProductId = this.variant.productId;
    this.variant = this.createDefaultVariant();
    this.variant.productId = preservedProductId;
  }

  cancel(): void {
    const variantListUrl = `${this.basePath}/list/${this.variant.productId}`;
    this.router.navigate([variantListUrl]);
  }

  private createDefaultVariant(): ProductVariantRecord {
    return {
      variantCode: '',
      productId: undefined,
      sku: '',
      barcode: '',
      price: undefined,
      costPrice: undefined,
      stockQuantity: undefined,
      approvalStatus: 'PENDING',
      status: 'ACTIVE'
    };
  }
}
