import { Component, OnInit } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { ProductService } from '../products/product.service';
import { QuotationService } from '../quotations/quotation.service';
import { OrderService } from '../orders/order.service';
import { InvoiceService } from '../invoices/invoice.service';
import { PaymentService } from '../payments/payment.service';
import { CartService } from '../carts/cart.service';

@Component({
  selector: 'app-buyer-dashboard',
  templateUrl: './buyer-dashboard.component.html',
  styleUrls: ['./buyer-dashboard.component.css']
})
export class BuyerDashboardComponent implements OnInit {
  stats: Array<{ title: string; value: string; growth: string; icon: string; colorClass: string }> = [];
  pipeline: Array<{ label: string; value: string; hint: string }> = [];
  quickActions = [
    { label: 'Browse Products', route: '/buyer/products', icon: 'bi bi-shop' },
    { label: 'View Cart', route: '/buyer/cart', icon: 'bi bi-cart-fill' },
    { label: 'Request Quote', route: '/buyer/quotations/create', icon: 'bi bi-file-earmark-text' },
    { label: 'Track Orders', route: '/buyer/orders', icon: 'bi bi-bag-check' },
    { label: 'Pay Invoices', route: '/buyer/invoices', icon: 'bi bi-receipt' },
    { label: 'View Payments', route: '/buyer/payments', icon: 'bi bi-cash-coin' }
  ];

  operationalAlerts: Array<{ title: string; detail: string; route: string }> = [];
  recentExecutions: Array<{ code: string; type: string; party: string; status: string; amount?: number; route: string }> = [];
  liveDataUnavailable = false;

  constructor(
    private productService: ProductService,
    private quotationService: QuotationService,
    private orderService: OrderService,
    private invoiceService: InvoiceService,
    private paymentService: PaymentService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadBuyerData();
  }

  private loadBuyerData(): void {
    combineLatest([
      this.safeLoad(this.productService.getProducts(), [] as any[]),
      this.safeLoad(this.quotationService.getQuotations(), [] as any[]),
      this.safeLoad(this.orderService.getOrders(), [] as any[]),
      this.safeLoad(this.invoiceService.getInvoices(), [] as any[]),
      this.safeLoad(this.paymentService.getPayments(), [] as any[]),
      this.safeLoad(this.cartService.getCarts(), [] as any[])
    ]).subscribe(([
      products,
      quotations,
      orders,
      invoices,
      payments,
      carts
    ]) => {
      const productRows = products as any[];
      const quotationRows = quotations as any[];
      const orderRows = orders as any[];
      const invoiceRows = invoices as any[];
      const paymentRows = payments as any[];
      const cartRows = carts as any[];

      this.liveDataUnavailable = productRows.length === 0 && quotationRows.length === 0 &&
        orderRows.length === 0 && invoiceRows.length === 0;

      const invoiceValue = invoiceRows.reduce((sum: number, item: any) => sum + (item.grandTotal || 0), 0);
      const paymentValue = paymentRows.reduce((sum: number, item: any) => sum + item.amount, 0);
      const pendingQuotations = quotationRows.filter((item: any) => item.status === 'PENDING').length;
      const dueInvoices = invoiceRows.filter((item: any) => (item.dueTotal || 0) > 0).length;
      const activeOrders = orderRows.filter((item: any) => item.lifecycleStatus === 'CONFIRMED').length;
      const cartItems = cartRows.reduce((total: number, cart: any) => total + (cart.itemCount || 0), 0);

      this.stats = [
        {
          title: 'Available Products',
          value: `${productRows.filter((item: any) => item.approvalStatus === 'APPROVED').length}`,
          growth: 'from verified suppliers',
          icon: 'bi bi-box-seam-fill',
          colorClass: 'green'
        },
        {
          title: 'Cart Items',
          value: `${cartItems}`,
          growth: `${cartRows.length} carts active`,
          icon: 'bi bi-cart-fill',
          colorClass: 'blue'
        },
        {
          title: 'Active Orders',
          value: `${activeOrders}`,
          growth: `${orderRows.filter((item: any) => item.lifecycleStatus === 'PENDING').length} pending`,
          icon: 'bi bi-bag-check-fill',
          colorClass: 'yellow'
        },
        {
          title: 'Pending Payments',
          value: `BDT ${(invoiceValue - paymentValue).toLocaleString()}`,
          growth: `${dueInvoices} invoices due`,
          icon: 'bi bi-cash-coin',
          colorClass: 'purple'
        }
      ];

      this.pipeline = [
        { label: 'Cart Items', value: `${cartItems}`, hint: 'items in your cart' },
        { label: 'Quotation Requests', value: `${pendingQuotations}`, hint: 'awaiting supplier response' },
        { label: 'Active Orders', value: `${activeOrders}`, hint: 'being processed' },
        { label: 'Due Invoices', value: `${dueInvoices}`, hint: 'require payment' }
      ];

      this.operationalAlerts = [
        {
          title: `${dueInvoices} invoices due`,
          detail: 'Invoices requiring payment to avoid late fees.',
          route: '/buyer/invoices'
        },
        {
          title: `${pendingQuotations} pending quotations`,
          detail: 'Quotation requests awaiting supplier responses.',
          route: '/buyer/quotations'
        },
        {
          title: `${orderRows.filter((item: any) => item.lifecycleStatus === 'SHIPPED').length} orders shipped`,
          detail: 'Orders have been shipped and are on their way.',
          route: '/buyer/orders'
        },
        {
          title: `${cartItems} items in cart`,
          detail: 'Complete your purchase by reviewing your cart.',
          route: '/buyer/cart'
        }
      ];

      this.recentExecutions = [
        ...quotationRows.map((item: any) => ({
          code: item.quotationCode,
          type: 'Quotation',
          party: item.vendorName || '-',
          status: item.status,
          route: `/buyer/quotations/details/${item.id}`
        })),
        ...orderRows.map((item: any) => ({
          code: item.orderCode,
          type: 'Order',
          party: item.vendorName || '-',
          status: `${item.lifecycleStatus}`,
          route: `/buyer/orders/details/${item.id}`
        })),
        ...invoiceRows.map((item: any) => ({
          code: item.invoiceCode,
          type: 'Invoice',
          party: item.vendorName || '-',
          status: item.financialStatus,
          amount: item.grandTotal,
          route: `/buyer/invoices/details/${item.id}`
        }))
      ].slice(0, 6);
    });
  }

  private safeLoad<T>(source: Observable<T>, fallback: T): Observable<T> {
    return source.pipe(
      catchError(() => {
        this.liveDataUnavailable = true;
        return of(fallback);
      })
    );
  }
}