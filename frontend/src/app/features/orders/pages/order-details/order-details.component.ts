import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

import { OrderRecord } from '../../order.model';
import { OrderService } from '../../order.service';
import { OrderWorkflowService } from '../../order-workflow.service';
import { InvoiceGenerationService } from '../../invoice-generation.service';
import { OrderDetailsResponse, InvoiceDetails, ShipmentDetails } from '../../workflow.model';
import { InvoiceItemService } from '../../../invoice-items/invoice-item.service';
import { InvoiceItemRecord } from '../../../invoice-items/invoice-item.model';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit {
  order?: OrderRecord;
  orderDetails?: OrderDetailsResponse;
  invoiceItemFallbacks: InvoiceItemRecord[] = [];
  loading = false;
  error?: string;

  private pendingInvoiceFocus = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
    private orderWorkflowService: OrderWorkflowService,
    private invoiceGenerationService: InvoiceGenerationService,
    private invoiceItemService: InvoiceItemService
  ) {}

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.paramMap.get('id'));
    if (orderId) {
      this.loadOrderData(orderId);
      return;
    }

    this.error = 'Invalid order id';
  }

  get currentOrder(): any {
    return this.orderDetails?.order || this.order;
  }

  get invoice(): InvoiceDetails | undefined {
    return this.orderDetails?.invoice;
  }

  get shipment(): ShipmentDetails | undefined {
    return this.orderDetails?.shipment;
  }

  get invoiceItems(): Array<{
    id: number;
    productName: string;
    variantCode: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }> {
    const workflowItems = this.invoice?.items || [];
    if (workflowItems.length > 0) {
      return workflowItems;
    }

    return this.invoiceItemFallbacks.map((item) => ({
      id: item.id || 0,
      productName: item.productName || 'Item',
      variantCode: item.variantCode || '',
      quantity: item.quantity,
      unitPrice: Number(item.unitPrice || 0),
      lineTotal: Number(item.totalPrice || 0)
    }));
  }

  private loadOrderData(orderId: number): void {
    this.loading = true;
    this.error = undefined;
    this.orderDetails = undefined;

    this.orderService.getOrderById(orderId).subscribe({
      next: (order) => {
        this.order = order;
        this.loading = false;
        this.tryFocusInvoice();
      },
      error: (err) => {
        console.error('Error loading order:', err);
        this.error = 'Failed to load order details';
        this.loading = false;
      }
    });

    this.orderWorkflowService.getOrderDetails(orderId).subscribe({
      next: (details) => {
        this.orderDetails = details;
        this.tryFocusInvoice();
        this.loadInvoiceItemsFallback(details.invoice?.id);
      },
      error: (err) => {
        console.log('Workflow details unavailable:', err?.message || err);
      }
    });
  }

  private loadInvoiceItemsFallback(invoiceId?: number): void {
    if (!invoiceId) {
      this.invoiceItemFallbacks = [];
      return;
    }

    this.invoiceItemService.getInvoiceItems(invoiceId).subscribe({
      next: (items) => {
        this.invoiceItemFallbacks = items;
      },
      error: (err) => {
        console.log('Invoice items fallback unavailable:', err?.message || err);
        this.invoiceItemFallbacks = [];
      }
    });
  }

  private getCurrentOrderId(): number | null {
    const id = this.currentOrder?.id ?? this.order?.id;
    return typeof id === 'number' ? id : null;
  }

  private tryFocusInvoice(): void {
    if (!this.pendingInvoiceFocus || !this.invoice) {
      return;
    }

    this.pendingInvoiceFocus = false;
    setTimeout(() => this.scrollToInvoiceSection(), 0);
  }

  private scrollToInvoiceSection(): void {
    document.getElementById('invoice-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  refreshOrder(): void {
    const orderId = this.getCurrentOrderId();
    if (orderId) {
      this.loadOrderData(orderId);
    }
  }

  confirmOrder(): void {
    const orderId = this.getCurrentOrderId();
    if (!orderId) {
      return;
    }

    this.orderWorkflowService.confirmOrder(orderId).subscribe({
      next: () => this.loadOrderData(orderId),
      error: (err) => {
        console.error('Error confirming order:', err);
        this.error = 'Failed to confirm order';
      }
    });
  }

  cancelOrder(): void {
    const orderId = this.getCurrentOrderId();
    if (!orderId) {
      return;
    }

    const reason = prompt('Enter cancellation reason:');
    if (!reason) {
      return;
    }

    this.orderWorkflowService.cancelOrder(orderId, { reason }).subscribe({
      next: () => this.loadOrderData(orderId),
      error: (err) => {
        console.error('Error cancelling order:', err);
        this.error = 'Failed to cancel order';
      }
    });
  }

  generateInvoiceAndView(): void {
    const orderId = this.getCurrentOrderId();
    if (!orderId) {
      this.error = 'Unable to generate invoice. Order information not available.';
      return;
    }

    if (this.invoice) {
      this.scrollToInvoiceSection();
      return;
    }

    this.pendingInvoiceFocus = true;
    this.invoiceGenerationService.generateFromOrder(orderId).subscribe({
      next: () => this.loadOrderData(orderId),
      error: (err) => {
        console.error('Error generating invoice:', err);
        this.pendingInvoiceFocus = false;
        this.error = 'Failed to generate invoice';
      }
    });
  }

  viewInvoice(): void {
    if (!this.invoice) {
      this.generateInvoiceAndView();
      return;
    }

    this.scrollToInvoiceSection();
  }

  getInvoicePrintRoute(): string | null {
    if (!this.invoice?.id) {
      return null;
    }

    const url = this.router.url;
    const prefix = url.startsWith('/admin/')
      ? '/admin'
      : url.startsWith('/buyer/')
        ? '/buyer'
        : url.startsWith('/supplier/')
          ? '/supplier'
          : '';

    if (!prefix || prefix === '/supplier') {
      return null;
    }

    return `${prefix}/invoices/${this.invoice.id}/print`;
  }

  canGenerateInvoice(): boolean {
    return !!this.currentOrder && !this.invoice;
  }

  canConfirmOrder(): boolean {
    return this.getOrderStatus() === 'PENDING';
  }

  canCancelOrder(): boolean {
    const status = this.getOrderStatus();
    return status === 'PENDING' || status === 'CONFIRMED';
  }

  getOrderStatus(): string {
    return this.currentOrder?.lifecycleStatus || 'N/A';
  }

  getFinancialStatus(): string {
    return this.invoice?.financialStatus || this.currentOrder?.financialStatus || 'UNPAID';
  }

  getShipmentStatus(): string {
    return this.shipment?.shipmentStatus || this.currentOrder?.shipmentStatus || 'N/A';
  }

  getSubtotal(): number {
    return Number(this.currentOrder?.subtotal || 0);
  }

  getTaxTotal(): number {
    return Number(this.currentOrder?.taxTotal || 0);
  }

  getDiscountTotal(): number {
    return Number(this.currentOrder?.discountTotal || 0);
  }

  getGrandTotal(): number {
    return Number(this.currentOrder?.grandTotal || 0);
  }

  getOrderNotes(): string {
    return this.currentOrder?.notes || '';
  }

  getPaymentProgress(): number {
    const grandTotal = Number(this.invoice?.grandTotal || this.getGrandTotal() || 0);
    if (!grandTotal) {
      return 0;
    }

    const paidTotal = Number(this.invoice?.paidTotal || 0);
    return Math.min(100, Math.round((paidTotal / grandTotal) * 100));
  }

  getCompanyName(): string {
    const order = this.currentOrder as any;
    return order?.companyName || order?.company?.companyName || (order?.companyId ? `Company #${order.companyId}` : 'N/A');
  }

  getQuotationRef(): string {
    const order = this.currentOrder as any;
    return order?.quotationCode || (order?.quotationId ? `Quotation #${order.quotationId}` : 'N/A');
  }

  formatStatus(status?: string): string {
    if (!status) {
      return 'N/A';
    }

    return status.replace(/_/g, ' ');
  }

  formatAmount(value?: number): string {
    return `BDT ${(Number(value || 0)).toLocaleString()}`;
  }

  formatDate(dateString?: string): string {
    if (!dateString) {
      return 'N/A';
    }

    const date = new Date(dateString);
    return Number.isNaN(date.getTime())
      ? 'N/A'
      : date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
  }

  getStatusBadgeClass(status?: string): string {
    switch ((status || '').toUpperCase()) {
      case 'PAID':
      case 'DELIVERED':
      case 'COMPLETED':
        return 'bg-success-subtle text-success';
      case 'PARTIALLY_PAID':
      case 'IN_TRANSIT':
      case 'SENT':
      case 'CONFIRMED':
      case 'PROCESSING':
        return 'bg-info-subtle text-info';
      case 'PENDING':
      case 'UNPAID':
      case 'DRAFT':
        return 'bg-warning-subtle text-warning';
      case 'OVERDUE':
      case 'CANCELLED':
      case 'RETURNED':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  }
}
