import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { ProductAttributeValueRecord } from '../../product-attribute-value.model';
import { ProductAttributeValueService } from '../../product-attribute-value.service';

@Component({
  selector: 'app-product-attribute-value-form',
  templateUrl: './product-attribute-value-form.component.html',
  styleUrls: ['./product-attribute-value-form.component.css']
})
export class ProductAttributeValueFormComponent implements OnInit {
  attributeValue: ProductAttributeValueRecord = this.createDefaultAttributeValue();
  isEditMode = false;
  private attributeValueId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productAttributeValueService: ProductAttributeValueService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.attributeValueId = id;
      this.productAttributeValueService.getProductAttributeValueById(id).subscribe((attributeValue) => {
        if (attributeValue) {
          this.attributeValue = { ...attributeValue };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.attributeValueId
      ? this.productAttributeValueService.updateProductAttributeValue(this.attributeValueId, this.attributeValue)
      : this.productAttributeValueService.createProductAttributeValue(this.attributeValue);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Attribute value updated successfully.' : 'Attribute value created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/product-attribute-values/list']));
      },
      error: () => this.alertService.error('Unable to save attribute value. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.attributeValueId) {
      this.productAttributeValueService.getProductAttributeValueById(this.attributeValueId).subscribe((attributeValue) => {
        this.attributeValue = attributeValue ? { ...attributeValue } : this.createDefaultAttributeValue();
      });
      return;
    }

    this.attributeValue = this.createDefaultAttributeValue();
  }

  cancel(): void {
    this.router.navigate(['/admin/product-attribute-values/list']);
  }

  private createDefaultAttributeValue(): ProductAttributeValueRecord {
    return {
      attributeValueCode: '',
      attributeId: undefined,
      value: '',
      sortOrder: 1,
      status: 'ACTIVE'
    };
  }
}
