import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CompanyService } from '../../../companies/company.service';
import { UserService } from '../../../users/user.service';
import { CartRecord } from '../../cart.model';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-cart-form',
  templateUrl: './cart-form.component.html',
  styleUrls: ['./cart-form.component.css']
})
export class CartFormComponent implements OnInit {
  cart: CartRecord = this.createDefaultCart();
  isEditMode = false;
  private cartId?: number;

  companies: Array<{ id?: number; companyName: string }> = [];
  users: Array<{ id?: number; fullName: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
    private companyService: CompanyService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.companyService.getCompanies().subscribe((companies) => (this.companies = companies));
    this.userService.getUsers().subscribe((users) => (this.users = users));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.cartId = id;
      this.cartService.getCartById(id).subscribe((cart) => {
        if (cart) {
          this.cart = { ...cart };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.cartId
      ? this.cartService.updateCart(this.cartId, this.cart)
      : this.cartService.createCart(this.cart);

    request$.subscribe(() => this.router.navigate(['/admin/carts/list']));
  }

  reset(): void {
    if (this.isEditMode && this.cartId) {
      this.cartService.getCartById(this.cartId).subscribe((cart) => {
        this.cart = cart ? { ...cart } : this.createDefaultCart();
      });
      return;
    }

    this.cart = this.createDefaultCart();
  }

  cancel(): void {
    this.router.navigate(['/admin/carts/list']);
  }

  private createDefaultCart(): CartRecord {
    return {
      cartCode: '',
      companyId: undefined,
      userId: undefined,
      status: 'ACTIVE'
    };
  }
}
