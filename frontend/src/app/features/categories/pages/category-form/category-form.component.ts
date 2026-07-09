import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { CategoryRecord } from '../../category.model';
import { CategoryService } from '../../category.service';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './category-form.component.css'
  ]
})
export class CategoryFormComponent implements OnInit {
  category: CategoryRecord = this.createDefaultCategory();
  isEditMode = false;
  private categoryId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.categoryId = id;
      this.categoryService.getCategoryById(id).subscribe((category) => {
        if (category) {
          this.category = { ...category };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.categoryId
      ? this.categoryService.updateCategory(this.categoryId, this.category)
      : this.categoryService.createCategory(this.category);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Category updated successfully.' : 'Category created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/categories/list']));
      },
      error: () => this.alertService.error('Unable to save category. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.categoryId) {
      this.categoryService.getCategoryById(this.categoryId).subscribe((category) => {
        this.category = category ? { ...category } : this.createDefaultCategory();
      });
      return;
    }

    this.category = this.createDefaultCategory();
  }

  cancel(): void {
    this.router.navigate(['/admin/categories/list']);
  }

  private createDefaultCategory(): CategoryRecord {
    return {
      categoryCode: 'CAT-SEEDS',
      name: 'Seeds & Planting Materials',
      slug: 'seeds-planting-materials',
      description: 'Certified seeds and planting materials for commercial agriculture.',
      imageUrl: 'https://example.com/images/categories/seeds.jpg',
      sortOrder: 1,
      approvalStatus: 'PENDING',
      status: 'ACTIVE'
    };
  }
}
