import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductVariantService } from '../../../product-variants/product-variant.service';
import { OrderItemRecord } from '../../order-item.model';
import { OrderItemService } from '../../order-item.service';

@Component({
  selector: 'app-order-item-form',
  templateUrl: './order-item-form.component.html',
  styleUrls: ['./order-item-form.component.css']
})
export class OrderItemFormComponent implements OnInit {
  item: OrderItemRecord = this.createDefaultItem();
  isEditMode = false;
  private itemId?: number;

  variants: Array<{ id?: number; variantCode: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderItemService: OrderItemService,
    private productVariantService: ProductVariantService
  ) {}

  ngOnInit(): void {
    this.productVariantService.getVariants().subscribe((variants) => (this.variants = variants));

    const orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    if (orderId) {
      this.item.orderId = orderId;
    }

    const editId = Number(this.route.snapshot.paramMap.get('id'));
    if (editId) {
      this.isEditMode = true;
      this.itemId = editId;
      this.orderItemService.getOrderItemById(editId).subscribe((item) => {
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
      ? this.orderItemService.updateOrderItem(this.itemId, this.item)
      : this.orderItemService.createOrderItem(this.item);

    request$.subscribe((item) => this.router.navigate(['/admin/order-items/list', item.orderId || this.item.orderId]));
  }

  reset(): void {
    if (this.isEditMode && this.itemId) {
      this.orderItemService.getOrderItemById(this.itemId).subscribe((item) => {
        this.item = item ? { ...item } : this.createDefaultItem();
      });
      return;
    }

    const preservedOrderId = this.item.orderId;
    this.item = this.createDefaultItem();
    this.item.orderId = preservedOrderId;
  }

  cancel(): void {
    this.router.navigate(['/admin/order-items/list', this.item.orderId]);
  }

  private createDefaultItem(): OrderItemRecord {
    return {
      orderId: undefined,
      variantId: undefined,
      quantity: 1,
      unitPrice: undefined,
      totalPrice: undefined
    };
  }
}
