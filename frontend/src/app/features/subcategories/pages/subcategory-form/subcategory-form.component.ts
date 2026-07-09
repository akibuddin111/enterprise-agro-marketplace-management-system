import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CategoryRecord } from '../../../categories/category.model';
import { CategoryService } from '../../../categories/category.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { SubcategoryRecord } from '../../subcategory.model';
import { SubcategoryService } from '../../subcategory.service';

@Component({
  selector: 'app-subcategory-form',
  templateUrl: './subcategory-form.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './subcategory-form.component.css'
  ]
})
export class SubcategoryFormComponent implements OnInit {
  subcategory: SubcategoryRecord = this.createDefaultSubcategory();
  categories: CategoryRecord[] = [];
  categoriesLoading = false;
  categoriesError = '';
  isEditMode = false;
  private subcategoryId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private subcategoryService: SubcategoryService,
    private categoryService: CategoryService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadCategories();

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.subcategoryId = id;
      this.subcategoryService.getSubcategoryById(id).subscribe((item) => {
        if (item) {
          this.subcategory = { ...item };
        }
      });
    }
  }

  save(): void {
    const payload: SubcategoryRecord = {
      ...this.subcategory,
      description: '',
      approvalStatus: 'APPROVED'
    };
    const request$ = this.isEditMode && this.subcategoryId
      ? this.subcategoryService.updateSubcategory(this.subcategoryId, payload)
      : this.subcategoryService.createSubcategory(payload);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Subcategory updated successfully.' : 'Subcategory created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/subcategories/list']));
      },
      error: () => this.alertService.error('Unable to save subcategory. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.subcategoryId) {
      this.subcategoryService.getSubcategoryById(this.subcategoryId).subscribe((item) => {
        this.subcategory = item ? { ...item } : this.createDefaultSubcategory();
      });
      return;
    }

    this.subcategory = this.createDefaultSubcategory();
  }

  cancel(): void {
    this.router.navigate(['/admin/subcategories/list']);
  }

  private createDefaultSubcategory(): SubcategoryRecord {
    return {
      subcategoryCode: 'SUB-HYBRID-SEEDS',
      categoryId: undefined,
      subcategoryName: 'Hybrid Seeds',
      description: '',
      approvalStatus: 'APPROVED',
      status: 'ACTIVE'
    };
  }

  private loadCategories(): void {
    this.categoriesLoading = true;
    this.categoriesError = '';

    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories.filter(
          (category) => category.status === 'ACTIVE' && category.approvalStatus === 'APPROVED'
        );
        if (!this.isEditMode && !this.subcategory.categoryId && this.categories.length) {
          this.subcategory.categoryId = this.categories[0].id;
        }
        this.categoriesLoading = false;
        this.categoriesError = this.categories.length ? '' : 'No active approved categories are available.';
      },
      error: () => {
        this.categories = [];
        this.categoriesLoading = false;
        this.categoriesError = 'Unable to load categories. Please try again.';
      }
    });
  }
}
