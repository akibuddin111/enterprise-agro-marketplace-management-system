import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductAttributeService } from '../../../product-attributes/product-attribute.service';
import { ProductAttributeValueService } from '../../../product-attribute-values/product-attribute-value.service';
import { ProductVariantAttributeRecord } from '../../product-variant-attribute.model';
import { ProductVariantAttributeService } from '../../product-variant-attribute.service';

@Component({
  selector: 'app-variant-attribute-mapping',
  templateUrl: './variant-attribute-mapping.component.html',
  styleUrls: ['./variant-attribute-mapping.component.css']
})
export class VariantAttributeMappingComponent implements OnInit {
  variantId?: number;
  mappings: ProductVariantAttributeRecord[] = [];
  draft: ProductVariantAttributeRecord = this.createDraft();

  attributes: Array<{ id?: number; attributeName: string }> = [];
  attributeValues: Array<{ id?: number; value: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productVariantAttributeService: ProductVariantAttributeService,
    private productAttributeService: ProductAttributeService,
    private productAttributeValueService: ProductAttributeValueService
  ) {}

  ngOnInit(): void {
    this.variantId = Number(this.route.snapshot.paramMap.get('variantId')) || undefined;
    this.draft.variantId = this.variantId;

    if (this.variantId) {
      this.productVariantAttributeService.getVariantAttributes(this.variantId).subscribe((mappings) => (this.mappings = mappings));
    }

    this.productAttributeService.getProductAttributes().subscribe((attributes) => (this.attributes = attributes));
    this.productAttributeValueService.getProductAttributeValues().subscribe((values) => (this.attributeValues = values));
  }

  save(): void {
    this.productVariantAttributeService.createVariantAttribute(this.draft).subscribe((created) => {
      this.mappings = [...this.mappings, created];
      this.reset();
    });
  }

  reset(): void {
    this.draft = this.createDraft();
    this.draft.variantId = this.variantId;
  }

  cancel(): void {
    this.router.navigate(['/admin/product-variants/list', this.variantId]);
  }

  private createDraft(): ProductVariantAttributeRecord {
    return {
      variantId: undefined,
      attributeId: undefined,
      attributeValueId: undefined
    };
  }
}
