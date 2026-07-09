import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductRecord } from '../../product.model';
import { ProductService } from '../../product.service';
import { ProductMediaService } from '../../../product-media/product-media.service';
import { ProductMediaRecord } from '../../../product-media/product-media.model';
import { ProductVariantService } from '../../../product-variants/product-variant.service';
import { ProductVariantRecord } from '../../../product-variants/product-variant.model';
import { CartItemService } from '../../../cart-items/cart-item.service';
import { CartService } from '../../../carts/cart.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product?: ProductRecord;
  productImages: ProductMediaRecord[] = [];
  productVariants: ProductVariantRecord[] = [];
  mainImage?: ProductMediaRecord;
  loading = true;
  selectedVariant?: ProductVariantRecord;

  // User role info
  userRole = '';
  isSupplier = false;
  isAdmin = false;
  isBuyer = false;

  // Role-based navigation paths
  variantsBasePath = '';
  cartPath = '';
  ordersPath = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private productMediaService: ProductMediaService,
    private productVariantService: ProductVariantService,
    private cartItemService: CartItemService,
    private cartService: CartService,
    private authShellService: AuthShellService,
    private router: Router,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    // Determine user role
    this.userRole = this.authShellService.getUserType();
    this.isSupplier = this.userRole === 'VENDOR_ORGANIZATION';
    this.isAdmin = this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF';
    this.isBuyer = this.userRole === 'BUYER_COMPANY_STAFF';

    // Set variants base path based on role
    if (this.isSupplier) {
      this.variantsBasePath = '/supplier/product-variants';
    } else if (this.isAdmin) {
      this.variantsBasePath = '/admin/product-variants';
    } else {
      this.variantsBasePath = '/product-variants';
    }

    // Set cart and orders paths based on role
    if (this.isBuyer) {
      this.cartPath = '/buyer/carts/shopping-cart';
      this.ordersPath = '/buyer/orders/checkout';
    } else if (this.isSupplier) {
      this.cartPath = '/supplier/carts/shopping-cart';
      this.ordersPath = '/supplier/orders/checkout';
    } else if (this.isAdmin) {
      this.cartPath = '/admin/carts/shopping-cart';
      this.ordersPath = '/admin/orders/checkout';
    } else {
      this.cartPath = '/carts/shopping-cart';
      this.ordersPath = '/orders/checkout';
    }

    const productId = Number(this.route.snapshot.paramMap.get('id'));

    if (productId) {
      this.productService.getProductById(productId).subscribe((product) => {
        this.product = product;
        this.loadProductImages(productId);
        this.loadProductVariants(productId);
        this.loading = false;
      });
    }
  }

  loadProductImages(productId: number): void {
    this.productMediaService.getProductMedia(productId).subscribe((media) => {
      this.productImages = media.filter(m => m.mediaType === 'IMAGE');
      if (this.productImages.length > 0) {
        this.mainImage = this.productImages[0];
      }
    });
  }

  loadProductVariants(productId: number): void {
    this.productVariantService.getVariants(productId).subscribe((variants) => {
      this.productVariants = variants;
      // Set first variant as default if available
      if (variants.length > 0) {
        this.selectedVariant = variants[0];
      }
    });
  }

  selectVariant(variant: ProductVariantRecord): void {
    this.selectedVariant = variant;
  }

  setMainImage(image: ProductMediaRecord): void {
    this.mainImage = image;
  }

  getImageUrl(image: ProductMediaRecord): string {
    if (image.fileUrl && image.fileUrl.startsWith('/uploads/')) {
      return environment.api.baseUrl.replace('/api', '') + image.fileUrl;
    }
    return image.mediaUrl || '';
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'ACTIVE':
        return 'bg-success-subtle text-success';
      case 'PENDING':
        return 'bg-warning-subtle text-warning';
      case 'APPROVED':
        return 'bg-primary-subtle text-primary';
      case 'LIVE':
        return 'bg-info-subtle text-info';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  }

  addToCart(): void {
    if (!this.product) return;

    // Check if user is authenticated
    if (!this.authShellService.hasSession()) {
      // For public users, prompt to login/register
      alert('Please login or register to add products to your cart.');
      this.router.navigate(['/auth/login']);
      return;
    }

    // Check if variants exist, if so use selected variant
    if (this.productVariants.length > 0 && !this.selectedVariant) {
      alert('Please select a product variant first!');
      return;
    }

    const variantToUse = this.selectedVariant || this.productVariants[0];
    if (!variantToUse) {
      alert('No variants available for this product!');
      return;
    }

    const productName = this.product.productName || 'Product';

    // First, try to get existing carts or create a new one
    console.log('Getting or creating cart for user...');
    this.cartService.getCarts().subscribe({
      next: (carts) => {
        console.log('Existing carts:', carts);

        // Try to find an active cart for the user, or create a new one
        let cartId = carts?.length > 0 ? carts[0].id : undefined;

        if (!cartId) {
          console.log('No cart found, creating new cart...');
          // Create a new cart
          const newCart = {
            cartCode: `CRT-${Date.now()}`,
            companyId: 1, // Default company - in real app this would be from user context
            companyName: 'Buyer Company', // In real app this would be from user context
            status: 'ACTIVE' as const
          };

          this.cartService.createCart(newCart).subscribe({
            next: (createdCart) => {
              console.log('New cart created:', createdCart);
              this.addCartItem(createdCart.id!, productName, variantToUse);
            },
            error: (err) => {
              console.error('Error creating cart:', err);
              alert('Failed to create shopping cart. Please try again.');
            }
          });
        } else {
          console.log('Using existing cart:', cartId);
          this.addCartItem(cartId, productName, variantToUse);
        }
      },
      error: (err) => {
        console.error('Error getting carts:', err);
        // If get carts fails, try to create a new cart directly
        const newCart = {
          cartCode: `CRT-${Date.now()}`,
          companyId: 1,
          companyName: 'Buyer Company', // In real app this would be from user context
          status: 'ACTIVE' as const
        };

        this.cartService.createCart(newCart).subscribe({
          next: (createdCart) => {
            console.log('New cart created:', createdCart);
            this.addCartItem(createdCart.id!, productName, variantToUse);
          },
          error: (createErr) => {
            console.error('Error creating cart:', createErr);
            alert('Failed to create shopping cart. Please try again.');
          }
        });
      }
    });
  }

  private addCartItem(cartId: number, productName: string, variantToUse: ProductVariantRecord): void {
    // For simplicity, we'll add with quantity 1
    // In a real app, you'd show a variant selection modal first
    const cartItem = {
      cartId: cartId,
      productId: this.product!.id,
      productName: productName,
      variantId: variantToUse.id || 1,
      variantCode: variantToUse.variantCode || 'DEFAULT',
      quantity: 1,
      unitPrice: variantToUse.price || 0
    };

    console.log('Adding to cart:', cartItem);
    console.log('Cart path:', this.cartPath);
    console.log('User role:', this.userRole);

    this.cartItemService.createCartItem(cartItem).subscribe({
      next: (response) => {
        console.log('Product added to cart successfully:', response);
        // Show success message
        alert(`${productName} (${variantToUse.variantCode}) has been added to your cart! Redirecting to cart...`);

        // Navigate to shopping cart page using role-based path
        console.log('Navigating to:', this.cartPath);
        this.router.navigate([this.cartPath]).then(success => {
          console.log('Navigation successful:', success);
        }).catch(err => {
          console.error('Navigation failed:', err);
          alert('Navigation to cart failed. Please try manually navigating to the cart.');
        });
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        alert('Failed to add product to cart. Please try again.');
      }
    });
  }

  buyNow(): void {
    // Add to cart and go directly to checkout
    this.addToCart();
    // The addToCart method will navigate to shopping cart
    // From there user can click "Buy Now" to go to checkout
  }

  editProduct(): void {
    if (!this.product?.id) return;

    // Navigate to appropriate edit page based on user role
    if (this.isSupplier) {
      this.router.navigate(['/supplier/products/edit', this.product.id]);
    } else if (this.isAdmin) {
      this.router.navigate(['/admin/products/edit', this.product.id]);
    } else {
      this.router.navigate(['/products/edit', this.product.id]);
    }
  }

  deleteProduct(): void {
    const product = this.product;
    if (!product?.id) return;
    const productId = product.id;

    this.alertService.confirmDelete(`Are you sure you want to delete product "${product.productName}"? This action cannot be undone.`).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.productService.deleteProduct(productId).subscribe({
        next: () => {
          alert('Product deleted successfully!');
          this.navigateBack();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Failed to delete product: ' + error.message);
        }
      });
    });
  }

  approveProduct(): void {
    const product = this.product;
    if (!product?.id) return;

    const productId = product.id;
    this.alertService.confirm(`Are you sure you want to approve product "${product.productName}"?`).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.productService.approveProduct(productId).subscribe({
        next: () => {
          alert('Product approved successfully!');
          // Reload the product details
          this.productService.getProductById(productId).subscribe((product) => {
            this.product = product;
          });
        },
        error: (error) => {
          console.error('Error approving product:', error);
          alert('Failed to approve product: ' + error.message);
        }
      });
    });
  }

  rejectProduct(): void {
    const product = this.product;
    if (!product?.id) return;

    const productId = product.id;
    this.alertService.confirm(`Are you sure you want to reject product "${product.productName}"?`).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.productService.rejectProduct(productId).subscribe({
        next: () => {
          alert('Product rejected successfully!');
          // Reload the product details
          this.productService.getProductById(productId).subscribe((product) => {
            this.product = product;
          });
        },
        error: (error) => {
          console.error('Error rejecting product:', error);
          alert('Failed to reject product: ' + error.message);
        }
      });
    });
  }

  navigateBack(): void {
    // Navigate back based on user role
    if (this.isSupplier) {
      this.router.navigate(['/supplier/products/list']);
    } else if (this.isAdmin) {
      this.router.navigate(['/admin/products/list']);
    } else {
      this.router.navigate(['/products/list']);
    }
  }

  canEditProduct(): boolean {
    // Suppliers can edit their own pending products
    // Admins can edit any product
    if (this.isAdmin) return true;
    if (this.isSupplier && this.product?.approvalStatus === 'PENDING') return true;
    return false;
  }

  canDeleteProduct(): boolean {
    // Only admins can delete products
    return this.isAdmin;
  }

  canApproveProduct(): boolean {
    // Only admins can approve products
    return this.isAdmin && this.product?.approvalStatus === 'PENDING';
  }

  getVariantListUrl(): string {
    return this.product?.id ? `${this.variantsBasePath}/list/${this.product.id}` : '';
  }

  getVariantCreateUrl(): string {
    return this.product?.id ? `${this.variantsBasePath}/create/${this.product.id}` : '';
  }

  canManageVariants(): boolean {
    // Both suppliers and admins can manage variants
    return this.isSupplier || this.isAdmin;
  }
}
