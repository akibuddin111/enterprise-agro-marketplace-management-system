import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductService } from '../../../products/product.service';
import { ProductVariantService } from '../../../product-variants/product-variant.service';
import { CartItemRecord } from '../../cart-item.model';
import { CartItemService } from '../../cart-item.service';

@Component({
  selector: 'app-cart-item-form',
  templateUrl: './cart-item-form.component.html',
  styleUrls: ['./cart-item-form.component.css']
})
export class CartItemFormComponent implements OnInit {
  item: CartItemRecord = this.createDefaultItem();
  isEditMode = false;
  private itemId?: number;

  products: Array<{ id?: number; productName: string }> = [];
  variants: Array<{ id?: number; variantCode: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartItemService: CartItemService,
    private productService: ProductService,
    private productVariantService: ProductVariantService
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((products) => (this.products = products));
    this.productVariantService.getVariants().subscribe((variants) => (this.variants = variants));

    const cartId = Number(this.route.snapshot.paramMap.get('cartId'));
    if (cartId) {
      this.item.cartId = cartId;
    }

    const editId = Number(this.route.snapshot.paramMap.get('id'));
    if (editId) {
      this.isEditMode = true;
      this.itemId = editId;
      this.cartItemService.getCartItemById(editId).subscribe((item) => {
        if (item) {
          this.item = { ...item };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.itemId
      ? this.cartItemService.updateCartItem(this.itemId, this.item)
      : this.cartItemService.createCartItem(this.item);

    request$.subscribe((item) => this.router.navigate(['/admin/cart-items/list', item.cartId || this.item.cartId]));
  }

  reset(): void {
    if (this.isEditMode && this.itemId) {
      this.cartItemService.getCartItemById(this.itemId).subscribe((item) => {
        this.item = item ? { ...item } : this.createDefaultItem();
      });
      return;
    }

    const preservedCartId = this.item.cartId;
    this.item = this.createDefaultItem();
    this.item.cartId = preservedCartId;
  }

  cancel(): void {
    this.router.navigate(['/admin/cart-items/list', this.item.cartId]);
  }

  private createDefaultItem(): CartItemRecord {
    return {
      cartId: undefined,
      productId: undefined,
      variantId: undefined,
      quantity: 1,
      unitPrice: undefined
    };
  }
}
