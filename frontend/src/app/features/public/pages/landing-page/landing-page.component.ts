import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ProductRecord } from '../../../products/product.model';
import { ProductService } from '../../../products/product.service';
import { ProductMediaService } from '../../../product-media/product-media.service';
import { ProductMediaRecord } from '../../../product-media/product-media.model';
import { ProductVariantRecord } from '../../../product-variants/product-variant.model';
import { ProductVariantService } from '../../../product-variants/product-variant.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  featuredProducts: ProductRecord[] = [];
  loadingProducts = true;
  productImages: Map<number, string[]> = new Map();
  productPrices: Map<number, number> = new Map();

  // Authentication state
  isAuthenticated = false;
  userDisplayName = '';
  userRole = '';
  isProfileDropdownOpen = false;

  constructor(
    private router: Router,
    private productService: ProductService,
    private productMediaService: ProductMediaService,
    private productVariantService: ProductVariantService,
    private authShellService: AuthShellService
  ) {}

  ngOnInit(): void {
    this.checkAuthentication();
    this.loadFeaturedProducts();
  }

  checkAuthentication(): void {
    this.isAuthenticated = this.authShellService.hasSession();
    this.userDisplayName = this.authShellService.getDisplayName();
    this.userRole = this.authShellService.getUserType();
  }

  loadFeaturedProducts(): void {
    console.log('Loading featured products from database...');

    // Load real products from database
    this.productService.getProducts({}).subscribe({
      next: (products: ProductRecord[]) => {
        console.log('Products loaded from database:', products);
        console.log('Number of products:', products.length);

        // Show all available products (max 8)
        this.featuredProducts = (products || []).slice(0, 8);

        // Load images for each product
        this.loadProductImages();
        this.loadProductPrices();

        this.loadingProducts = false;
        console.log('Featured products loaded successfully');
      },
      error: (error: any) => {
        console.error('Error loading products from database:', error);
        this.featuredProducts = [];
        this.loadingProducts = false;
      }
    });
  }

  loadProductImages(): void {
    this.featuredProducts.forEach(product => {
      const productId = product.id;
      if (productId) {
        this.productMediaService.getProductMedia(productId).subscribe({
          next: (media: ProductMediaRecord[]) => {
            const imageUrls = media
              .filter(m => m.mediaType === 'IMAGE')
              .map(m => this.getImageUrl(m))
              .filter(url => url !== null) as string[];
            this.productImages.set(productId, imageUrls);
          },
          error: (error) => {
            console.log(`No images for product ${productId}, using category emoji`);
            this.productImages.set(productId, []);
          }
        });
      }
    });
  }

  loadProductPrices(): void {
    this.featuredProducts.forEach(product => {
      const productId = product.id;
      if (!productId) {
        return;
      }

      this.productVariantService.getVariants(productId).subscribe({
        next: (variants: ProductVariantRecord[]) => {
          const pricedVariant = this.getDisplayVariant(variants || []);
          if (pricedVariant?.price !== undefined && pricedVariant.price !== null) {
            this.productPrices.set(productId, pricedVariant.price);
          }
        },
        error: () => {
          this.productPrices.delete(productId);
        }
      });
    });
  }

  openProductDetails(product: ProductRecord): void {
    if (!product.id) return;

    // Navigate to product details page (publicly accessible)
    this.router.navigate(['/products', product.id]);
  }

  addToCart(product: ProductRecord, event: Event): void {
    // Prevent card click event
    event.stopPropagation();

    // Check if user is authenticated
    if (!this.authShellService.hasSession()) {
      // For public users, prompt to login/register
      alert('Please login or register to add products to your cart.');
      this.navigateToLogin();
      return;
    }

    // Navigate to product details where they can add to cart
    this.openProductDetails(product);
  }

  buyNow(product: ProductRecord, event: Event): void {
    // Prevent card click event
    event.stopPropagation();

    // Check if user is authenticated
    if (!this.authShellService.hasSession()) {
      // For public users, prompt to login/register
      alert('Please login or register to purchase products.');
      this.navigateToLogin();
      return;
    }

    // Navigate to product details where they can buy
    this.openProductDetails(product);
  }

  navigateToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  navigateToRegister(): void {
    this.router.navigate(['/auth/register']);
  }

  navigateToAbout(): void {
    this.router.navigate(['/about']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }

  viewProductDetails(productId: number): void {
    // For public users, redirect to login/registration
    alert('Please login or register to view full product details.');
    this.navigateToRegister();
  }

  getFeaturedProductPrice(product: ProductRecord): number | null {
    if (product.id && this.productPrices.has(product.id)) {
      return this.productPrices.get(product.id) as number;
    }

    if (product.pricePerUnit !== undefined && product.pricePerUnit !== null) {
      return product.pricePerUnit;
    }

    return null;
  }

  formatPrice(price: number): string {
    return `৳${(price || 0).toLocaleString()}`;
  }

  getStockStatus(stock: number): string {
    if (!stock) return 'Out of Stock';
    if (stock < 10) return 'Low Stock';
    return 'In Stock';
  }

  getStockClass(stock: number): string {
    if (!stock) return 'out-of-stock';
    if (stock < 10) return 'low-stock';
    return 'in-stock';
  }

  getMainProductImage(product: ProductRecord): string {
    if (!product.id) return '';

    const images = this.productImages.get(product.id);
    if (images && images.length > 0) {
      return images[0]; // Return first image
    }

    return ''; // No image available
  }

  hasProductImage(product: ProductRecord): boolean {
    if (!product.id) return false;
    const images = this.productImages.get(product.id);
    return !!(images && images.length > 0);
  }

  getCategoryImage(categoryName: string): string {
    // Return category-based placeholder images
    const categoryImages: { [key: string]: string } = {
      'Fertilizers': '🌱',
      'Crops & Seeds': '🌾',
      'Agro Chemicals': '🧪',
      'Farm Equipment': '🚜',
      'Grains & Cereals': '🌾',
      'Vegetables': '🥬',
      'Fruits': '🍎'
    };

    // Check if category name contains any of these keys
    for (const [key, emoji] of Object.entries(categoryImages)) {
      if (categoryName && categoryName.includes(key)) {
        return emoji;
      }
    }

    return '📦'; // Default placeholder
  }

  onImageError(event: Event, product: ProductRecord): void {
    // If image fails to load, remove it from the array so fallback shows
    if (product.id) {
      this.productImages.set(product.id, []);
    }
  }

  getImageUrl(media: ProductMediaRecord): string | null {
    if (!media) return null;

    // If fileUrl exists and starts with /uploads/, construct full URL
    if (media.fileUrl && media.fileUrl.startsWith('/uploads/')) {
      // Remove /api from baseUrl and append fileUrl
      const baseUrl = 'http://localhost:8080'; // Default backend URL
      return baseUrl + media.fileUrl;
    }

    // Fallback to mediaUrl if available
    return media.mediaUrl || null;
  }

  private getDisplayVariant(variants: ProductVariantRecord[]): ProductVariantRecord | undefined {
    return variants.find(variant => variant.status === 'ACTIVE' && variant.approvalStatus === 'APPROVED' && this.hasPrice(variant))
      || variants.find(variant => variant.status === 'ACTIVE' && this.hasPrice(variant))
      || variants.find(variant => this.hasPrice(variant));
  }

  private hasPrice(variant: ProductVariantRecord): boolean {
    return variant.price !== undefined && variant.price !== null;
  }

  // Profile dropdown methods
  toggleProfileDropdown(): void {
    this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
  }

  closeProfileDropdown(): void {
    this.isProfileDropdownOpen = false;
  }

  goToProfile(): void {
    this.closeProfileDropdown();
    // Navigate to profile page (will be implemented)
    alert('Profile page will be implemented here.');
  }

  goToDashboard(): void {
    this.closeProfileDropdown();
    // Navigate to appropriate dashboard based on user role
    if (this.userRole === 'BUYER_COMPANY_STAFF') {
      this.router.navigate(['/buyer/dashboard']);
    } else if (this.userRole === 'VENDOR_ORGANIZATION') {
      this.router.navigate(['/supplier/dashboard']);
    } else if (this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/dashboard']);
    }
  }

  logout(): void {
    this.closeProfileDropdown();
    this.authShellService.logout();
    // Reload the page to reset authentication state
    window.location.reload();
  }
}
