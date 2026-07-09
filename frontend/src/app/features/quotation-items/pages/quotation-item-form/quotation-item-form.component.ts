import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductVariantService } from '../../../product-variants/product-variant.service';
import { QuotationItemRecord } from '../../quotation-item.model';
import { QuotationItemService } from '../../quotation-item.service';

@Component({
  selector: 'app-quotation-item-form',
  templateUrl: './quotation-item-form.component.html',
  styleUrls: ['./quotation-item-form.component.css']
})
export class QuotationItemFormComponent implements OnInit {
  item: QuotationItemRecord = this.createDefaultItem();
  isEditMode = false;
  private itemId?: number;

  variants: Array<{ id?: number; variantCode: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quotationItemService: QuotationItemService,
    private productVariantService: ProductVariantService
  ) {}

  ngOnInit(): void {
    this.productVariantService.getVariants().subscribe((variants) => (this.variants = variants));

    const quotationId = Number(this.route.snapshot.paramMap.get('quotationId'));
    if (quotationId) {
      this.item.quotationId = quotationId;
    }

    const editId = Number(this.route.snapshot.paramMap.get('id'));
    if (editId) {
      this.isEditMode = true;
      this.itemId = editId;
      this.quotationItemService.getQuotationItemById(editId).subscribe((item) => {
        if (item) {
          this.item = { ...item };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.itemId
      ? this.quotationItemService.updateQuotationItem(this.itemId, this.item)
      : this.quotationItemService.createQuotationItem(this.item);

    request$.subscribe((item) => this.router.navigate(['/admin/quotation-items/list', item.quotationId || this.item.quotationId]));
  }

  reset(): void {
    if (this.isEditMode && this.itemId) {
      this.quotationItemService.getQuotationItemById(this.itemId).subscribe((item) => {
        this.item = item ? { ...item } : this.createDefaultItem();
      });
      return;
    }

    const preservedQuotationId = this.item.quotationId;
    this.item = this.createDefaultItem();
    this.item.quotationId = preservedQuotationId;
  }

  cancel(): void {
    this.router.navigate(['/admin/quotation-items/list', this.item.quotationId]);
  }

  private createDefaultItem(): QuotationItemRecord {
    return {
      quotationId: undefined,
      variantId: undefined,
      requestedQuantity: 1,
      quotedPrice: undefined,
      approvedQuantity: undefined
    };
  }
}
