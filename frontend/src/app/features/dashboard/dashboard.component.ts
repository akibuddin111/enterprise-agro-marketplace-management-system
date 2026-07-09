import { Component, OnInit } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { ApprovalService } from '../approvals/approval.service';
import { CompanyService } from '../companies/company.service';
import { InventoryLevelService } from '../inventory-levels/inventory-level.service';
import { InvoiceService } from '../invoices/invoice.service';
import { OrderService } from '../orders/order.service';
import { PaymentService } from '../payments/payment.service';
import { ProductService } from '../products/product.service';
import { ShipmentService } from '../shipments/shipment.service';
import { VendorService } from '../vendors/vendor.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: Array<{ title: string; value: string; growth: string; icon: string; colorClass: string }> = [];
  pipeline: Array<{ label: string; value: string; hint: string }> = [];
  quickActions = [
    { label: 'Create Product', route: '/products/create', icon: 'bi bi-box-seam' },
    { label: 'Add Inventory', route: '/warehouses/create', icon: 'bi bi-boxes' },
    { label: 'Create Quotation', route: '/quotations/create', icon: 'bi bi-file-earmark-text' },
    { label: 'Create Order', route: '/orders/create', icon: 'bi bi-bag-check' },
    { label: 'Create Invoice', route: '/invoices/create', icon: 'bi bi-receipt' },
    { label: 'Record Payment', route: '/payments/create', icon: 'bi bi-cash-coin' }
  ];
  companiesByType: Array<{ label: string; value: number }> = [];
  operationalAlerts: Array<{ title: string; detail: string; route: string }> = [];
  recentExecutions: Array<{ code: string; type: string; party: string; status: string; amount?: number; route: string }> = [];
  liveDataUnavailable = false;

  constructor(
    private companyService: CompanyService,
    private vendorService: VendorService,
    private productService: ProductService,
    private orderService: OrderService,
    private invoiceService: InvoiceService,
    private paymentService: PaymentService,
    private shipmentService: ShipmentService,
    private approvalService: ApprovalService,
    private inventoryLevelService: InventoryLevelService
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.safeLoad(this.companyService.getCompanies(), [] as any[]),
      this.safeLoad(this.vendorService.getVendors(), [] as any[]),
      this.safeLoad(this.productService.getProducts(), [] as any[]),
      this.safeLoad(this.orderService.getOrders(), [] as any[]),
      this.safeLoad(this.invoiceService.getInvoices(), [] as any[]),
      this.safeLoad(this.paymentService.getPayments(), [] as any[]),
      this.safeLoad(this.shipmentService.getShipments(), [] as any[]),
      this.safeLoad(this.approvalService.getApprovals(), [] as any[]),
      this.safeLoad(this.inventoryLevelService.getInventoryLevels(), [] as any[])
    ]).subscribe(([
      companies,
      vendors,
      products,
      orders,
      invoices,
      payments,
      shipments,
      approvals,
      inventoryLevels
    ]) => {
      const companyRows = companies as any[];
      const vendorRows = vendors as any[];
      const productRows = products as any[];
      const orderRows = orders as any[];
      const invoiceRows = invoices as any[];
      const paymentRows = payments as any[];
      const shipmentRows = shipments as any[];
      const approvalRows = approvals as any[];
      const inventoryRows = inventoryLevels as any[];

      this.liveDataUnavailable = companyRows.length === 0 && vendorRows.length === 0 && productRows.length === 0 &&
        orderRows.length === 0 && invoiceRows.length === 0 && paymentRows.length === 0 &&
        shipmentRows.length === 0 && approvalRows.length === 0 && inventoryRows.length === 0;

      const invoiceValue = invoiceRows.reduce((sum: number, item: any) => sum + (item.grandTotal || 0), 0);
      const paymentValue = paymentRows.reduce((sum: number, item: any) => sum + item.amount, 0);
      const lowStock = inventoryRows.filter((item: any) => item.availableQty <= item.reorderLevel).length;
      const dueInvoices = invoiceRows.filter((item: any) => (item.dueTotal || 0) > 0).length;
      const pendingShipments = shipmentRows.filter((item: any) => item.shipmentStatus === 'PENDING').length;
      const pendingApprovals = approvalRows.filter((item: any) => item.approvalStatus === 'PENDING').length;

      this.stats = [
        {
          title: 'Buyer Companies',
          value: `${companyRows.filter((item: any) => item.companyType === 'BUYER').length}`,
          growth: `${vendorRows.length} vendor orgs`,
          icon: 'bi bi-buildings-fill',
          colorClass: 'blue'
        },
        {
          title: 'Approved Products',
          value: `${productRows.filter((item: any) => item.approvalStatus === 'APPROVED').length}`,
          growth: `${productRows.filter((item: any) => item.approvalStatus !== 'APPROVED').length} awaiting review`,
          icon: 'bi bi-box-seam-fill',
          colorClass: 'green'
        },
        {
          title: 'Invoice Exposure',
          value: `BDT ${invoiceValue.toLocaleString()}`,
          growth: `Collected BDT ${paymentValue.toLocaleString()}`,
          icon: 'bi bi-receipt-cutoff',
          colorClass: 'yellow'
        },
        {
          title: 'Live Shipments',
          value: `${shipmentRows.filter((item: any) => item.shipmentStatus === 'IN_TRANSIT' || item.shipmentStatus === 'DISPATCHED').length}`,
          growth: `${lowStock} low-stock lanes`,
          icon: 'bi bi-truck',
          colorClass: 'cyan'
        }
      ];

      this.pipeline = [
        { label: 'Vendor Approvals', value: `${vendorRows.filter((item: any) => item.approvalStatus !== 'APPROVED').length}`, hint: 'onboarding and compliance' },
        { label: 'Order Queue', value: `${orderRows.length}`, hint: 'company purchase orders' },
        { label: 'Finance Checks', value: `${paymentRows.filter((item: any) => item.verificationStatus !== 'VERIFIED').length}`, hint: 'unverified collections' },
        { label: 'Workflow Tasks', value: `${approvalRows.filter((item: any) => item.approvalStatus !== 'APPROVED').length}`, hint: 'cross-module approvals' }
      ];

      this.companiesByType = [
        { label: 'Buyer Companies', value: companyRows.filter((item: any) => item.companyType === 'BUYER').length },
        { label: 'Vendor Companies', value: companyRows.filter((item: any) => item.companyType === 'VENDOR').length },
        { label: 'Platform Entities', value: companyRows.filter((item: any) => item.companyType === 'PLATFORM').length }
      ];

      this.operationalAlerts = [
        {
          title: `${pendingApprovals} pending approvals`,
          detail: 'Vendor, product, order, and payment approvals are consolidated.',
          route: '/approvals/dashboard'
        },
        {
          title: `${lowStock} low stock positions`,
          detail: 'Warehouse-based stock planning needs review before quotation expansion.',
          route: '/inventory-levels/list'
        },
        {
          title: `${dueInvoices} due invoices`,
          detail: 'Outstanding buyer receivables need payment follow-up.',
          route: '/invoices/list'
        },
        {
          title: `${pendingShipments} pending shipments`,
          detail: 'Logistics release is being held by warehouse or finance prerequisites.',
          route: '/shipments/list'
        }
      ];

      this.recentExecutions = [
        ...orderRows.map((item: any) => ({
          code: item.orderCode,
          type: 'Order',
          party: item.companyName || '-',
          status: `${item.lifecycleStatus} · ${item.financialStatus}`,
          route: `/orders/details/${item.id}`
        })),
        ...invoiceRows.map((item: any) => ({
          code: item.invoiceCode,
          type: 'Invoice',
          party: item.companyName || '-',
          status: `${item.lifecycleStatus} · ${item.financialStatus}`,
          amount: item.grandTotal,
          route: `/invoices/details/${item.id}`
        })),
        ...paymentRows.map((item: any) => ({
          code: item.paymentCode,
          type: 'Payment',
          party: item.companyName || '-',
          status: item.status,
          amount: item.amount,
          route: `/payments/details/${item.id}`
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
