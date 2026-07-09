import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartItemService } from '../../../cart-items/cart-item.service';
import { CartItemRecord } from '../../../cart-items/cart-item.model';
import { CartService } from '../../../carts/cart.service';
import { CartRecord } from '../../../carts/cart.model';
import { CheckoutService, CartSummary, CheckoutRequest } from '../../checkout.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cartSummary?: CartSummary;
  loading = false;
  submitting = false;
  error?: string;

  cities: any[] = [];
  shippingMethods: any[] = [
    { id: 'STANDARD', name: 'Standard Shipping (3-5 business days)', cost: 50 },
    { id: 'EXPRESS', name: 'Express Shipping (1-2 business days)', cost: 100 },
    { id: 'SAME_DAY', name: 'Same Day Delivery', cost: 200 }
  ];

  paymentMethods: any[] = [
    { id: 'CASH_ON_DELIVERY', name: 'Cash on Delivery' },
    { id: 'BANK_TRANSFER', name: 'Bank Transfer' },
    { id: 'MOBILE_BANKING', name: 'Mobile Banking (bKash/Nagad/Rocket)' },
    { id: 'CARD', name: 'Credit/Debit Card' }
  ];

  shippingCost = 0;
  totalAmount = 0;

  // Role-based navigation
  userRole = '';
  orderDetailsPath = '';
  orderListPath = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private checkoutService: CheckoutService,
    private cartItemService: CartItemService,
    private cartService: CartService,
    private authShellService: AuthShellService
  ) {
    // Determine role-based paths
    this.userRole = this.authShellService.getUserType();
    if (this.userRole === 'BUYER_COMPANY_STAFF') {
      this.orderDetailsPath = '/buyer/orders/details';
      this.orderListPath = '/buyer/orders/list';
    } else if (this.userRole === 'VENDOR_ORGANIZATION') {
      this.orderDetailsPath = '/supplier/orders/details';
      this.orderListPath = '/supplier/orders/list';
    } else if (this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF') {
      this.orderDetailsPath = '/admin/orders/details';
      this.orderListPath = '/admin/orders/list';
    } else {
      this.orderDetailsPath = '/orders/details';
      this.orderListPath = '/orders/list';
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.applyDefaultValues();
    this.loadCartData();
    this.loadCities();
  }

  private initForm(): void {
    this.checkoutForm = this.fb.group({
      // Personal Details
      name: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{11}$')]],
      email: ['', [Validators.required, Validators.email]],

      // Shipping Details
      address: ['', [Validators.required, Validators.minLength(10)]],
      zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{4,6}$')]],
      city: ['', Validators.required],

      // Shipping & Payment
      shippingMethod: ['STANDARD', Validators.required],
      paymentMethod: ['CASH_ON_DELIVERY', Validators.required],

      // Optional
      notes: ['']
    });

    // Update shipping cost when method changes
    this.checkoutForm.get('shippingMethod')?.valueChanges.subscribe(value => {
      this.updateShippingCost(value);
    });
  }

  private applyDefaultValues(): void {
    const session = this.authShellService.getSession();
    const displayName = session.displayName || 'Demo Buyer';
    const email = session.email || 'buyer@krishisheba.local';
    const phone = this.deriveDemoPhone(session.userId);

    this.checkoutForm.patchValue({
      name: displayName,
      phone,
      email,
      address: 'House 24, Road 12, Banani, Dhaka',
      zipCode: '1213',
      city: 'DHAKA',
      shippingMethod: 'STANDARD',
      paymentMethod: 'CASH_ON_DELIVERY',
      notes: 'Please call before delivery and leave the parcel at the reception if I am unavailable.'
    });

    this.updateShippingCost(this.checkoutForm.value.shippingMethod);
  }

  private deriveDemoPhone(userId: number | null): string {
    if (userId === 4) {
      return '01710000004';
    }
    if (userId === 3) {
      return '01710000003';
    }
    if (userId === 2) {
      return '01710000002';
    }
    if (userId === 1) {
      return '01710000001';
    }
    return '01710000000';
  }

  private loadCartData(): void {
    this.loading = true;
    this.error = undefined;

    const requestedCartId = this.getRequestedCartId();

    if (requestedCartId) {
      this.loadCartItems(requestedCartId);
      return;
    }

    this.cartService.getCarts().subscribe({
      next: (carts) => {
        const activeCart = this.selectActiveCart(carts);
        if (!activeCart?.id) {
          this.error = 'Your cart is empty. Please add items to your cart first.';
          this.loading = false;
          return;
        }

        this.loadCartItems(activeCart.id);
      },
      error: (err) => {
        console.error('Error loading carts:', err);
        this.error = 'Failed to load cart data. Please add items to your cart first.';
        this.loading = false;
      }
    });
  }

  private getRequestedCartId(): number | null {
    const rawCartId = this.route.snapshot.queryParamMap.get('cartId');
    if (!rawCartId) {
      return null;
    }

    const parsed = Number(rawCartId);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }

  private selectActiveCart(carts: CartRecord[]): CartRecord | undefined {
    if (!carts || carts.length === 0) {
      return undefined;
    }

    return carts.find(cart => cart.status === 'ACTIVE') || carts[0];
  }

  private loadCartItems(cartId: number): void {
    this.cartItemService.getCartItems(cartId).subscribe({
      next: (items) => {
        if (!items || items.length === 0) {
          this.error = 'Your cart is empty. Please add items to your cart first.';
          this.loading = false;
          return;
        }

        this.cartSummary = this.buildCartSummary(items);
        this.updateTotalAmount();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading cart items:', err);
        this.error = 'Failed to load cart data. Please add items to your cart first.';
        this.loading = false;
      }
    });
  }

  private buildCartSummary(items: CartItemRecord[]): CartSummary {
    const subtotal = items.reduce((sum, item) => sum + ((item.unitPrice || 0) * (item.quantity || 0)), 0);
    const tax = Math.round(subtotal * 0.15); // 15% tax

    return {
      items: items.map(item => ({
        id: item.id!,
        productVariantId: item.variantId || 0,
        productName: item.productName || 'Unknown Product',
        variantCode: item.variantCode || 'N/A',
        quantity: item.quantity || 0,
        unitPrice: item.unitPrice || 0,
        lineTotal: (item.unitPrice || 0) * (item.quantity || 0)
      })),
      subtotal: subtotal,
      tax: tax,
      discount: 0,
      total: subtotal + tax,
      itemCount: items.length
    };
  }

  private loadCities(): void {
    this.checkoutService.getCities().subscribe({
      next: (cities) => {
        this.cities = cities;
        this.ensureDefaultCity();
      },
      error: (err) => {
        console.error('Error loading cities:', err);
        // Add default cities if API fails
        this.cities = [
          { id: 'DHAKA', name: 'Dhaka' },
          { id: 'CHITTAGONG', name: 'Chittagong' },
          { id: 'SYLHET', name: 'Sylhet' },
          { id: 'RAJSHAHI', name: 'Rajshahi' },
          { id: 'KHULNA', name: 'Khulna' }
        ];
        this.ensureDefaultCity();
      }
    });
  }

  private ensureDefaultCity(): void {
    const currentCity = this.checkoutForm.value.city;
    if (currentCity) {
      return;
    }

    const defaultCity = this.cities.find(city => city.id === 'DHAKA') || this.cities[0];
    if (defaultCity) {
      this.checkoutForm.patchValue({ city: defaultCity.id });
    }
  }

  private updateShippingCost(method: string): void {
    const selected = this.shippingMethods.find(m => m.id === method);
    this.shippingCost = selected ? selected.cost : 0;
    this.updateTotalAmount();
  }

  private updateTotalAmount(): void {
    if (this.cartSummary) {
      this.totalAmount = this.cartSummary.total + this.shippingCost;
    }
  }

  get name() { return this.checkoutForm.get('name'); }
  get phone() { return this.checkoutForm.get('phone'); }
  get email() { return this.checkoutForm.get('email'); }
  get address() { return this.checkoutForm.get('address'); }
  get zipCode() { return this.checkoutForm.get('zipCode'); }
  get city() { return this.checkoutForm.get('city'); }

  // convenience getter for easy access to form fields
  get f() { return this.checkoutForm.controls; }

  onSubmit(): void {
    if (!this.cartSummary || this.cartSummary.items.length === 0) {
      this.error = 'Your cart is empty. Please add items to your cart first.';
      return;
    }

    if (this.checkoutForm.invalid) {
      this.markFormGroupTouched(this.checkoutForm);
      return;
    }

    this.submitting = true;
    this.error = undefined;

    // Process checkout directly (we already have cart items)
    this.processCheckout();
  }

  private processCheckout(): void {
    if (!this.cartSummary || this.cartSummary.items.length === 0) {
      this.error = 'Your cart is empty. Please add items to your cart first.';
      this.submitting = false;
      return;
    }

    console.log('Starting checkout process...');
    console.log('Cart items:', this.cartSummary.items);
    console.log('Form data:', this.checkoutForm.value);

    const checkoutData: CheckoutRequest = {
      personalDetails: {
        name: this.checkoutForm.value.name,
        phone: this.checkoutForm.value.phone,
        email: this.checkoutForm.value.email
      },
      shippingDetails: {
        address: this.checkoutForm.value.address,
        zipCode: this.checkoutForm.value.zipCode,
        city: this.checkoutForm.value.city
      },
      shippingMethod: this.checkoutForm.value.shippingMethod,
      paymentMethod: this.checkoutForm.value.paymentMethod,
      notes: this.checkoutForm.value.notes || undefined,
      cartItems: this.cartSummary.items
    };

    console.log('Checkout data prepared:', checkoutData);

    this.checkoutService.checkout(checkoutData).subscribe({
      next: (response) => {
        console.log('Checkout successful! Order created:', response);
        this.submitting = false;

        // Show success message
        alert(`Order placed successfully!\n\nOrder ID: ${response.orderId}\nOrder Code: ${response.orderCode}\nTotal Amount: ৳${response.totalAmount}\n\nRedirecting to your orders...`);

        // Navigate to order list page using role-based path
        console.log('Navigating to order list:', this.orderListPath);
        this.router.navigate([this.orderListPath], {
          queryParams: { checkout: 'success', orderId: response.orderId }
        });
      },
      error: (err) => {
        console.error('Checkout failed:', err);
        this.error = err.error?.message || err.message || 'Failed to process checkout. Please try again.';
        this.submitting = false;

        // Show detailed error for debugging
        setTimeout(() => {
          console.error('Detailed error:', err);
          alert(`Checkout failed: ${err.error?.message || err.message || 'Unknown error'}`);
        }, 100);
      }
    });
  }

  goBackToCart(): void {
    this.router.navigate(['/carts']);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  getShippingMethodName(methodId: string): string {
    const method = this.shippingMethods.find(m => m.id === methodId);
    return method ? method.name : methodId;
  }

  getPaymentMethodName(methodId: string): string {
    const method = this.paymentMethods.find(m => m.id === methodId);
    return method ? method.name : methodId;
  }
}
