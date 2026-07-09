import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { OrderService } from './order.service';
import { OrderRecord } from './order.model';
import { InventoryTransactionService } from '../inventory-transactions/inventory-transaction.service';
import { InventoryTransactionRecord } from '../inventory-transactions/inventory-transaction.model';

export interface CartItem {
  id: number;
  productVariantId: number;
  productName: string;
  variantCode: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  imageUrl?: string;
}

export interface CartSummary {
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  itemCount: number;
}

export interface CheckoutRequest {
  personalDetails: {
    name: string;
    phone: string;
    email: string;
  };
  shippingDetails: {
    address: string;
    zipCode: string;
    city: string;
  };
  shippingMethod: string;
  paymentMethod: string;
  notes?: string;
  cartItems?: CartItem[];
}

export interface CheckoutResponse {
  orderId: number;
  orderCode: string;
  totalAmount: number;
}

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {
  private apiUrl = '/api';

  constructor(
    private http: HttpClient,
    private orderService: OrderService,
    private inventoryTransactionService: InventoryTransactionService
  ) {}

  /**
   * Get cart summary for current user
   */
  getCartSummary(): Observable<CartSummary> {
    return this.http.get<CartSummary>(`${this.apiUrl}/carts/summary`);
  }

  /**
   * Get available cities
   */
  getCities(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/locations/cities`);
  }

  /**
   * Get available shipping methods
   */
  getShippingMethods(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/shipping-methods`);
  }

  /**
   * Get available payment methods
   */
  getPaymentMethods(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/payment-methods`);
  }

  /**
   * Validate cart before checkout
   */
  validateCart(): Observable<any> {
    return this.http.post(`${this.apiUrl}/carts/validate`, {});
  }

  /**
   * Process checkout and create order
   */
  checkout(checkoutData: CheckoutRequest): Observable<CheckoutResponse> {
    if (!checkoutData.cartItems || checkoutData.cartItems.length === 0) {
      throw new Error('No items in cart');
    }

    // Calculate totals from cart items
    const subtotal = checkoutData.cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const taxTotal = Math.round(subtotal * 0.15); // 15% tax
    const discountTotal = 0;
    const grandTotal = subtotal + taxTotal - discountTotal;

    // Generate order code
    const orderCode = `ORD-${Date.now()}`;

    // Create order from checkout data
    const orderPayload: OrderRecord = {
      orderCode: orderCode,
      companyId: 1, // Default company ID - should be from user context
      approvalStatus: 'PENDING',
      lifecycleStatus: 'DRAFT',
      financialStatus: 'UNPAID',
      shipmentStatus: 'PENDING',
      orderDate: new Date().toISOString().split('T')[0],
      subtotal: subtotal,
      taxTotal: taxTotal,
      discountTotal: discountTotal,
      grandTotal: grandTotal,
      notes: `Customer: ${checkoutData.personalDetails.name}, ${checkoutData.personalDetails.phone}
Email: ${checkoutData.personalDetails.email}
Shipping: ${checkoutData.shippingDetails.address}, ${checkoutData.shippingDetails.city}, ${checkoutData.shippingDetails.zipCode}
Method: ${checkoutData.shippingMethod}
Payment: ${checkoutData.paymentMethod}
${checkoutData.notes ? 'Notes: ' + checkoutData.notes : ''}`
    };

    // Create order and return formatted response
    return this.orderService.createOrder(orderPayload).pipe(
      map((order) => {
        // Create inventory transactions for each cart item
        this.createInventoryTransactionsForOrder(order.id!, checkoutData);

        return {
          orderId: order.id!,
          orderCode: order.orderCode,
          totalAmount: order.grandTotal || 0
        };
      })
    );
  }

  /**
   * Create inventory transactions when order is placed
   */
  private createInventoryTransactionsForOrder(orderId: number, checkoutData: CheckoutRequest): void {
    if (!checkoutData.cartItems) return;

    checkoutData.cartItems.forEach((cartItem: any) => {
      const inventoryTransaction: InventoryTransactionRecord = {
        productId: cartItem.productId || cartItem.productVariantId,
        productName: cartItem.productName,
        variantId: cartItem.productVariantId || cartItem.variantId,
        variantCode: cartItem.variantCode,
        warehouseId: 1, // Default warehouse - should be from configuration
        warehouseName: 'Main Warehouse',
        transactionType: 'ORDER_FULFILLMENT',
        referenceType: 'ORDER',
        referenceId: `ORD-${orderId}`,
        quantityChange: -cartItem.quantity, // Negative for outbound
        beforeQuantity: (cartItem.quantity || 1) + (cartItem.quantity || 1), // Simulated before quantity
        afterQuantity: cartItem.quantity || 1, // Simulated after quantity
        createdAt: new Date().toISOString()
      };

      // In a real implementation, this would make an API call
      // For now, we'll just log the transaction
      console.log('Creating inventory transaction:', inventoryTransaction);

      // This would be: this.inventoryTransactionService.createTransaction(inventoryTransaction).subscribe(...)
    });
  }

  /**
   * Calculate shipping cost
   */
  calculateShipping(city: string, shippingMethod: string): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/shipping/calculate`, {
      city,
      shippingMethod
    });
  }
}
