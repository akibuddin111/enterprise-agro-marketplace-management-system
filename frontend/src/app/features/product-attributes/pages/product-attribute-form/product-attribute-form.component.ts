import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { ProductAttributeRecord } from '../../product-attribute.model';
import { ProductAttributeService } from '../../product-attribute.service';

@Component({
  selector: 'app-product-attribute-form',
  templateUrl: './product-attribute-form.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './product-attribute-form.component.css'
  ]
})
export class ProductAttributeFormComponent implements OnInit {
  attribute: ProductAttributeRecord = this.createDefaultAttribute();
  isEditMode = false;
  private attributeId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productAttributeService: ProductAttributeService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.attributeId = id;
      this.productAttributeService.getProductAttributeById(id).subscribe((attribute) => {
        if (attribute) {
          this.attribute = { ...attribute };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.attributeId
      ? this.productAttributeService.updateProductAttribute(this.attributeId, this.attribute)
      : this.productAttributeService.createProductAttribute(this.attribute);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Attribute updated successfully.' : 'Attribute created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/product-attributes/list']));
      },
      error: () => this.alertService.error('Unable to save attribute. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.attributeId) {
      this.productAttributeService.getProductAttributeById(this.attributeId).subscribe((attribute) => {
        this.attribute = attribute ? { ...attribute } : this.createDefaultAttribute();
      });
      return;
    }

    this.attribute = this.createDefaultAttribute();
  }

  cancel(): void {
    this.router.navigate(['/admin/product-attributes/list']);
  }

  private createDefaultAttribute(): ProductAttributeRecord {
    return {
      attributeCode: 'ATTR-GRADE',
      attributeName: 'Product Grade',
      inputType: 'SELECT',
      description: 'Defines the commercial quality grade of a product variant.',
      status: 'ACTIVE'
    };
  }
}
