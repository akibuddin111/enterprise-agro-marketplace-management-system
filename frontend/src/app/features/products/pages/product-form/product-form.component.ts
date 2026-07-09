import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { BrandService } from '../../../brands/brand.service';
import { CategoryService } from '../../../categories/category.service';
import { SubcategoryService } from '../../../subcategories/subcategory.service';
import { UnitService } from '../../../units/unit.service';
import { ProductRecord } from '../../product.model';
import { ProductService } from '../../product.service';
import { ProductMediaService } from '../../../product-media/product-media.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  product: ProductRecord = this.createDefaultProduct();
  isEditMode = false;
  private productId?: number;

  // B2B Focused Data
  categories: Array<{ id?: number; name: string }> = [];
  subcategories: Array<{ id?: number; subcategoryName: string }> = [];
  brands: Array<{ id?: number; brandName: string }> = [];
  units: Array<{ id?: number; unitName: string }> = [];

  // Image Upload
  selectedFile?: File;
  selectedFileName: string = '';
  isUploading: boolean = false;
  uploadMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService,
    private subcategoryService: SubcategoryService,
    private brandService: BrandService,
    private unitService: UnitService,
    private productMediaService: ProductMediaService,
    private authShellService: AuthShellService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadLookups();

    // Check if we're in edit mode
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.productId = id;
      this.loadProductForEdit(id);
    }
  }

  private loadLookups(): void {
    // Load essential lookup data for dropdowns
    this.categoryService.getCategories().subscribe((data: any) => {
      this.categories = (data as any[]) || [];
      // Add hardcoded fallback categories if empty
      if (this.categories.length === 0) {
        this.categories = [
          { id: 1, name: 'Fertilizers' },
          { id: 2, name: 'Crops & Seeds' },
          { id: 3, name: 'Agro Chemicals' },
          { id: 4, name: 'Grains & Cereals' },
          { id: 5, name: 'Vegetables' }
        ];
      }
    });

    this.subcategoryService.getSubcategories().subscribe((data: any) => {
      this.subcategories = (data as any[]) || [];
      // Add hardcoded fallback subcategories if empty
      if (this.subcategories.length === 0) {
        this.subcategories = [
          { id: 1, subcategoryName: 'Urea' },
          { id: 2, subcategoryName: 'Rice' },
          { id: 3, subcategoryName: 'Wheat' },
          { id: 4, subcategoryName: 'Insecticides' }
        ];
      }
    });

    this.brandService.getBrands().subscribe((data: any) => {
      this.brands = (data as any[]) || [];
      // Add hardcoded fallback brands if empty
      if (this.brands.length === 0) {
        this.brands = [
          { id: 1, brandName: 'PRAN' },
          { id: 2, brandName: 'ACI' },
          { id: 3, brandName: 'Square' },
          { id: 4, brandName: 'Local' }
        ];
      }
    });

    this.unitService.getUnits().subscribe((data: any) => {
      this.units = (data as any[]) || [];
      // Add hardcoded fallback units if empty
      if (this.units.length === 0) {
        this.units = [
          { id: 1, unitName: 'Kilogram' },
          { id: 2, unitName: 'Ton' },
          { id: 3, unitName: 'Bag' },
          { id: 4, unitName: 'Piece' },
          { id: 5, unitName: 'Liter' }
        ];
      }
    });
  }

  private loadProductForEdit(id: number): void {
    this.productService.getProductById(id).subscribe((product) => {
      if (product) {
        this.product = { ...product };
      }
    });
  }

  save(): void {
    // Validate required fields
    if (!this.validateProduct()) {
      return;
    }

    // Set B2B-specific defaults
    this.product.vendorId = this.getCurrentVendorId();
    this.product.workflowStatus = 'READY_FOR_REVIEW';
    this.product.approvalStatus = 'PENDING';
    this.product.lifecycleStatus = this.product.lifecycleStatus || 'ACTIVE';

    const request$ = this.isEditMode && this.productId
      ? this.productService.updateProduct(this.productId, this.product)
      : this.productService.createProduct(this.product);

    request$.subscribe((result) => {
      const productId = this.isEditMode ? this.productId! : (result as any).id;

      if (this.selectedFile && productId) {
        this.uploadProductImage(productId);
      } else {
        this.showSuccessAndRedirect();
      }
    });
  }

  cancel(): void {
    // Navigate back based on user role
    const userRole = this.authShellService.getUserType();
    if (userRole === 'VENDOR_ORGANIZATION') {
      this.router.navigate(['/supplier/products/list']);
    } else if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN_STAFF') {
      this.router.navigate(['/admin/products/list']);
    } else {
      this.router.navigate(['/products/list']);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Validate file size (2MB limit)
      if (file.size > 2 * 1024 * 1024) {
        this.uploadMessage = 'File size must be less than 2MB';
        return;
      }

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        this.uploadMessage = 'Only JPG, PNG, and WEBP images are allowed';
        return;
      }

      this.selectedFile = file;
      this.selectedFileName = file.name;
      this.uploadMessage = '';
    }
  }

  removeSelectedFile(): void {
    this.selectedFile = undefined;
    this.selectedFileName = '';
    this.uploadMessage = '';
  }

  private uploadProductImage(productId: number): void {
    if (!this.selectedFile) {
      return;
    }

    this.isUploading = true;
    this.uploadMessage = '';

    this.productMediaService.uploadProductImage(productId, this.selectedFile).subscribe({
      next: () => {
        this.uploadMessage = 'Product created successfully! Image uploaded.';
        this.isUploading = false;

        setTimeout(() => {
          this.showSuccessAndRedirect();
        }, 2000);
      },
      error: (error) => {
        this.uploadMessage = 'Product created but image upload failed: ' + error.message;
        this.isUploading = false;

        setTimeout(() => {
          this.showSuccessAndRedirect();
        }, 3000);
      }
    });
  }

  private validateProduct(): boolean {
    // Required fields validation
    if (!this.product.productName?.trim()) {
      this.alertService.error('Product name is required');
      return false;
    }

    if (!this.product.productCode?.trim()) {
      this.alertService.error('Product code is required');
      return false;
    }

    if (!this.product.categoryId) {
      this.alertService.error('Category is required');
      return false;
    }

    if (!this.product.unitId) {
      this.alertService.error('Unit of measurement is required');
      return false;
    }

    if (!this.product.pricePerUnit || this.product.pricePerUnit <= 0) {
      this.alertService.error('Valid price per unit is required');
      return false;
    }

    if (!this.product.minimumOrderQuantity || this.product.minimumOrderQuantity < 1) {
      this.alertService.error('Minimum order quantity must be at least 1');
      return false;
    }

    if (!this.product.shortDescription?.trim()) {
      this.alertService.error('Short description is required');
      return false;
    }

    return true;
  }

  private getCurrentVendorId(): number {
    // For suppliers, their own vendor ID should be auto-populated
    // For demo purposes, always use vendor ID 1 which exists in backend
    return 1;
  }

  private showSuccessAndRedirect(): void {
    const message = this.isEditMode
      ? 'Product updated successfully!'
      : 'Product created successfully! It will be reviewed by platform admin.';

    // Navigate back based on user role
    const userRole = this.authShellService.getUserType();
    this.alertService.success(message).then(() => {
      if (userRole === 'VENDOR_ORGANIZATION') {
        this.router.navigate(['/supplier/products/list']);
      } else if (userRole === 'SUPER_ADMIN' || userRole === 'ADMIN_STAFF') {
        this.router.navigate(['/admin/products/list']);
      } else {
        this.router.navigate(['/products/list']);
      }
    });
  }

  private createDefaultProduct(): ProductRecord {
    return {
      productCode: '',
      productName: '',
      vendorId: 0,
      categoryId: 0,
      subcategoryId: 0,
      brandId: 0,
      unitId: 0,
      shortDescription: '',
      description: '',
      workflowStatus: 'READY_FOR_REVIEW',
      approvalStatus: 'PENDING',
      lifecycleStatus: 'ACTIVE',
      // B2B specific fields
      pricePerUnit: 0,
      minimumOrderQuantity: 1,
      availableStock: 0,
      leadTimeDays: 3,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    } as ProductRecord;
  }
}
