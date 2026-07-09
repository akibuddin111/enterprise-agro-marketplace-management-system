import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { CartItemService } from '../../../cart-items/cart-item.service';
import { CartItemRecord } from '../../../cart-items/cart-item.model';
import { CartService } from '../../../carts/cart.service';
import { ProductMediaService } from '../../../product-media/product-media.service';
import { ProductMediaRecord } from '../../../product-media/product-media.model';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { environment } from '../../../../../environments/environment';

export interface CartItemWithImage extends CartItemRecord {
  productImage?: string;
  productImages?: ProductMediaRecord[];
  loadingImage?: boolean;
}

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})
export class ShoppingCartComponent implements OnInit {
  cartItems: CartItemWithImage[] = [];
  loading = true;
  error?: string;
  currentCartId?: number;

  // Summary data
  subtotal = 0;
  tax = 0;
  discount = 0;
  shipping = 50;
  total = 0;
  itemCount = 0;

  constructor(
    private cartItemService: CartItemService,
    private cartService: CartService,
    private productMediaService: ProductMediaService,
    private router: Router,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadCartItems();
  }

  loadCartItems(): void {
    this.loading = true;

    // First get all carts to find the user's active cart
    this.cartService.getCarts().subscribe({
      next: (carts) => {
        console.log('Available carts:', carts);

        if (carts && carts.length > 0) {
          // Use the first available cart
          const cartId = carts[0].id;
          this.currentCartId = cartId;
          console.log('Loading items from cart:', cartId);

          this.cartItemService.getCartItems(cartId).subscribe({
            next: (items) => {
              this.cartItems = items.map(item => ({
                ...item,
                loadingImage: true
              }));

              // Load product images for each cart item
              this.cartItems.forEach(item => {
                if (item.productId) {
                  this.loadProductImages(item);
                } else {
                  item.loadingImage = false;
                }
              });

              this.calculateSummary();
              this.loading = false;
            },
            error: (err) => {
              console.error('Error loading cart items:', err);
              this.error = 'Failed to load cart items';
              this.loading = false;
            }
          });
        } else {
          console.log('No carts found, cart is empty');
          this.cartItems = [];
          this.calculateSummary();
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('Error loading carts:', err);
        this.error = 'Failed to load cart';
        this.loading = false;
      }
    });
  }

  loadProductImages(cartItem: CartItemWithImage): void {
    this.productMediaService.getProductMedia(cartItem.productId!).subscribe({
      next: (media) => {
        const images = media.filter(m => m.mediaType === 'IMAGE');
        cartItem.productImages = images;

        // Set main product image
        if (images.length > 0) {
          const mainImage = images[0];
          if (mainImage.fileUrl && mainImage.fileUrl.startsWith('/uploads/')) {
            cartItem.productImage = environment.api.baseUrl.replace('/api', '') + mainImage.fileUrl;
          } else {
            cartItem.productImage = mainImage.mediaUrl || '';
          }
        }

        cartItem.loadingImage = false;
      },
      error: (err) => {
        console.error('Error loading product images:', err);
        cartItem.loadingImage = false;
      }
    });
  }

  getProductImagePlaceholder(item: CartItemWithImage): string {
    if (item.productImage) {
      return item.productImage;
    }
    // Generate a consistent placeholder based on product name
    return `https://via.placeholder.com/100x100/f8f9fa/6c757d?text=${encodeURIComponent(item.productName?.substring(0, 2) || 'PR')}`;
  }

  calculateSummary(): void {
    this.itemCount = this.cartItems.length;
    this.subtotal = this.cartItems.reduce((sum, item) => sum + ((item.unitPrice || 0) * (item.quantity || 0)), 0);
    this.tax = Math.round(this.subtotal * 0.15); // 15% tax
    this.discount = 0; // No discount for now
    this.total = this.subtotal + this.tax + this.shipping - this.discount;
  }

  updateQuantity(item: CartItemRecord, newQuantity: number): void {
    if (newQuantity < 1 || !item.id) return;

    this.cartItemService.updateCartItem(item.id, { ...item, quantity: newQuantity }).subscribe({
      next: (updated) => {
        // Update local item
        const index = this.cartItems.findIndex(i => i.id === item.id);
        if (index !== -1 && updated) {
          this.cartItems[index] = updated;
          this.calculateSummary();
        }
      },
      error: (err) => {
        console.error('Error updating quantity:', err);
        alert('Failed to update quantity');
      }
    });
  }

  removeItem(item: CartItemRecord): void {
    const itemId = item.id;
    if (!itemId) return;

    this.alertService.confirmDelete(`Remove ${item.productName} from cart?`).then((result) => {
      if (!result.isConfirmed) return;

      // Call the API to permanently delete the cart item
      this.cartItemService.deleteCartItem(itemId).subscribe({
        next: () => {
          // Remove from local array only after successful API call
          this.cartItems = this.cartItems.filter(i => i.id !== itemId);
          this.calculateSummary();

          // Show success message
          console.log('Cart item removed successfully:', item.productName);
        },
        error: (err) => {
          console.error('Error removing cart item:', err);
          alert('Failed to remove item from cart. Please try again.');
        }
      });
    });
  }

  continueShopping(): void {
    // Check current URL to determine the right products path
    const currentUrl = this.router.url;
    let productsPath = '/products/list';

    if (currentUrl.includes('/buyer/')) {
      productsPath = '/buyer/products/list';
    } else if (currentUrl.includes('/supplier/')) {
      productsPath = '/supplier/products/list';
    } else if (currentUrl.includes('/admin/')) {
      productsPath = '/admin/products/list';
    }

    this.router.navigate([productsPath]);
  }

  buyNow(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    // Determine checkout path based on current URL
    const currentUrl = this.router.url;
    let checkoutPath = '/orders/checkout';

    if (currentUrl.includes('/buyer/')) {
      checkoutPath = '/buyer/orders/checkout';
    } else if (currentUrl.includes('/supplier/')) {
      checkoutPath = '/supplier/orders/checkout';
    } else if (currentUrl.includes('/admin/')) {
      checkoutPath = '/admin/orders/checkout';
    }

    this.router.navigate([checkoutPath], {
      queryParams: this.currentCartId ? { cartId: this.currentCartId } : undefined
    });
  }

  clearCart(): void {
    if (this.cartItems.length === 0) return;

    this.alertService.confirmDelete('Are you sure you want to clear your cart? This will remove all items.').then((result) => {
      if (!result.isConfirmed) return;

      // Get items with IDs
      const itemsToDelete = this.cartItems.filter(item => item.id);

      if (itemsToDelete.length === 0) {
        this.cartItems = [];
        this.calculateSummary();
        return;
      }

      // Delete all cart items via API
      const deleteRequests = itemsToDelete.map(item => this.cartItemService.deleteCartItem(item.id!));

      forkJoin(deleteRequests).subscribe({
        next: () => {
          // Clear local array only after successful API calls
          this.cartItems = [];
          this.calculateSummary();
          console.log('Cart cleared successfully');
        },
        error: (err) => {
          console.error('Error clearing cart:', err);
          alert('Failed to clear some items from cart. Please try again.');
        }
      });
    });
  }

  getLineTotal(item: CartItemRecord): number {
    return (item.unitPrice || 0) * (item.quantity || 0);
  }
}
