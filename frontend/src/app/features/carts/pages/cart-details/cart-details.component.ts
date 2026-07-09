import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { CartRecord } from '../../cart.model';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-cart-details',
  templateUrl: './cart-details.component.html',
  styleUrls: ['./cart-details.component.css']
})
export class CartDetailsComponent implements OnInit {
  cart?: CartRecord;

  constructor(private route: ActivatedRoute, private cartService: CartService) {}

  ngOnInit(): void {
    const cartId = Number(this.route.snapshot.paramMap.get('id'));
    if (cartId) {
      this.cartService.getCartById(cartId).subscribe((cart) => (this.cart = cart));
    }
  }
}
