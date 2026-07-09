import { Component, OnInit } from '@angular/core';

import { CartRecord } from '../../cart.model';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-cart-list',
  templateUrl: './cart-list.component.html',
  styleUrls: ['./cart-list.component.css']
})
export class CartListComponent implements OnInit {
  carts: CartRecord[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.getCarts().subscribe((carts) => (this.carts = carts));
  }
}
