import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductVariantService } from '../../../product-variants/product-variant.service';
import { InvoiceItemRecord } from '../../invoice-item.model';
import { InvoiceItemService } from '../../invoice-item.service';

@Component({
  selector: 'app-invoice-item-form',
  templateUrl: './invoice-item-form.component.html',
  styleUrls: ['./invoice-item-form.component.css']
})
export class InvoiceItemFormComponent implements OnInit {
  item: InvoiceItemRecord = this.createDefaultItem();
  isEditMode = false;
  private itemId?: number;

  variants: Array<{ id?: number; variantCode: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private invoiceItemService: InvoiceItemService,
    private productVariantService: ProductVariantService
  ) {}

  ngOnInit(): void {
    this.productVariantService.getVariants().subscribe((variants) => (this.variants = variants));

    const invoiceId = Number(this.route.snapshot.paramMap.get('invoiceId'));
    if (invoiceId) {
      this.item.invoiceId = invoiceId;
    }

    const editId = Number(this.route.snapshot.paramMap.get('id'));
    if (editId) {
      this.isEditMode = true;
      this.itemId = editId;
      this.invoiceItemService.getInvoiceItemById(editId).subscribe((item) => {
        if (item) {
          this.item = { ...item };
        }
      });
    }
  }

  save(): void {
    if (this.item.unitPrice && this.item.quantity) {
      this.item.totalPrice = this.item.unitPrice * this.item.quantity;
    }

    const request$ = this.isEditMode && this.itemId
      ? this.invoiceItemService.updateInvoiceItem(this.itemId, this.item)
      : this.invoiceItemService.createInvoiceItem(this.item);

    request$.subscribe((item) => this.router.navigate(['/admin/invoice-items/list', item.invoiceId || this.item.invoiceId]));
  }

  reset(): void {
    if (this.isEditMode && this.itemId) {
      this.invoiceItemService.getInvoiceItemById(this.itemId).subscribe((item) => {
        this.item = item ? { ...item } : this.createDefaultItem();
      });
      return;
    }

    const preservedInvoiceId = this.item.invoiceId;
    this.item = this.createDefaultItem();
    this.item.invoiceId = preservedInvoiceId;
  }

  cancel(): void {
    this.router.navigate(['/admin/invoice-items/list', this.item.invoiceId]);
  }

  private createDefaultItem(): InvoiceItemRecord {
    return {
      invoiceId: undefined,
      variantId: undefined,
      quantity: 1,
      unitPrice: undefined,
      totalPrice: undefined
    };
  }
}
