import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { CartItemRecord } from '../../cart-item.model';
import { CartItemService } from '../../cart-item.service';

@Component({
  selector: 'app-cart-item-list',
  templateUrl: './cart-item-list.component.html',
  styleUrls: ['./cart-item-list.component.css']
})
export class CartItemListComponent implements OnInit {
  cartId?: number;
  items: CartItemRecord[] = [];

  constructor(private route: ActivatedRoute, private cartItemService: CartItemService) {}

  ngOnInit(): void {
    this.cartId = Number(this.route.snapshot.paramMap.get('cartId')) || undefined;
    this.cartItemService.getCartItems(this.cartId).subscribe((items) => (this.items = items));
  }
}
