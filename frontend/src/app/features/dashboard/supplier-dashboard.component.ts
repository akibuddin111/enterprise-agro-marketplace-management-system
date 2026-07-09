import { Component, OnInit } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { ApprovalService } from '../approvals/approval.service';
import { ProductService } from '../products/product.service';
import { QuotationService } from '../quotations/quotation.service';
import { OrderService } from '../orders/order.service';
import { ShipmentService } from '../shipments/shipment.service';
import { InventoryLevelService } from '../inventory-levels/inventory-level.service';
import { InvoiceService } from '../invoices/invoice.service';

@Component({
  selector: 'app-supplier-dashboard',
  templateUrl: './supplier-dashboard.component.html',
  styleUrls: ['./supplier-dashboard.component.css']
})
export class SupplierDashboardComponent implements OnInit {
  stats: Array<{ title: string; value: string; growth: string; icon: string; colorClass: string }> = [];
  pipeline: Array<{ label: string; value: string; hint: string }> = [];
  quickActions = [
    { label: 'Add Product', route: '/supplier/products/create', icon: 'bi bi-box-seam' },
    { label: 'View Quotations', route: '/supplier/quotations', icon: 'bi bi-file-earmark-text' },
    { label: 'Manage Orders', route: '/supplier/orders', icon: 'bi bi-bag-check' },
    { label: 'Create Shipment', route: '/supplier/shipments/create', icon: 'bi bi-truck' },
    { label: 'Update Inventory', route: '/supplier/inventory', icon: 'bi bi-boxes' },
    { label: 'View Invoices', route: '/supplier/invoices', icon: 'bi bi-receipt' }
  ];

  operationalAlerts: Array<{ title: string; detail: string; route: string }> = [];
  recentExecutions: Array<{ code: string; type: string; party: string; status: string; amount?: number; route: string }> = [];
  liveDataUnavailable = false;

  constructor(
    private productService: ProductService,
    private quotationService: QuotationService,
    private orderService: OrderService,
    private shipmentService: ShipmentService,
    private inventoryLevelService: InventoryLevelService,
    private invoiceService: InvoiceService,
    private approvalService: ApprovalService
  ) {}

  ngOnInit(): void {
    this.loadSupplierData();
  }

  private loadSupplierData(): void {
    combineLatest([
      this.safeLoad(this.productService.getProducts(), [] as any[]),
      this.safeLoad(this.quotationService.getQuotations(), [] as any[]),
      this.safeLoad(this.orderService.getOrders(), [] as any[]),
      this.safeLoad(this.shipmentService.getShipments(), [] as any[]),
      this.safeLoad(this.inventoryLevelService.getInventoryLevels(), [] as any[]),
      this.safeLoad(this.invoiceService.getInvoices(), [] as any[]),
      this.safeLoad(this.approvalService.getApprovals(), [] as any[])
    ]).subscribe(([
      products,
      quotations,
      orders,
      shipments,
      inventoryLevels,
      invoices,
      approvals
    ]) => {
      const productRows = products as any[];
      const quotationRows = quotations as any[];
      const orderRows = orders as any[];
      const shipmentRows = shipments as any[];
      const inventoryRows = inventoryLevels as any[];
      const invoiceRows = invoices as any[];
      const approvalRows = approvals as any[];

      this.liveDataUnavailable = productRows.length === 0 && quotationRows.length === 0 &&
        orderRows.length === 0 && shipmentRows.length === 0;

      const invoiceValue = invoiceRows.reduce((sum: number, item: any) => sum + (item.grandTotal || 0), 0);
      const pendingQuotations = quotationRows.filter((item: any) => item.status === 'PENDING').length;
      const lowStock = inventoryRows.filter((item: any) => item.availableQty <= item.reorderLevel).length;
      const pendingShipments = shipmentRows.filter((item: any) => item.shipmentStatus === 'PENDING').length;
      const pendingApprovals = approvalRows.filter((item: any) => item.approvalStatus === 'PENDING').length;

      this.stats = [
        {
          title: 'Active Products',
          value: `${productRows.filter((item: any) => item.approvalStatus === 'APPROVED').length}`,
          growth: `${productRows.filter((item: any) => item.approvalStatus !== 'APPROVED').length} pending approval`,
          icon: 'bi bi-box-seam-fill',
          colorClass: 'green'
        },
        {
          title: 'Pending Quotations',
          value: `${pendingQuotations}`,
          growth: `${quotationRows.length - pendingQuotations} responded`,
          icon: 'bi bi-file-earmark-text-fill',
          colorClass: 'yellow'
        },
        {
          title: 'Active Orders',
          value: `${orderRows.filter((item: any) => item.lifecycleStatus === 'CONFIRMED').length}`,
          growth: `${orderRows.filter((item: any) => item.lifecycleStatus === 'PENDING').length} new orders`,
          icon: 'bi bi-bag-check-fill',
          colorClass: 'blue'
        },
        {
          title: 'Invoice Value',
          value: `BDT ${invoiceValue.toLocaleString()}`,
          growth: `${invoiceRows.length} invoices generated`,
          icon: 'bi bi-receipt-cutoff',
          colorClass: 'purple'
        }
      ];

      this.pipeline = [
        { label: 'Quotation Requests', value: `${pendingQuotations}`, hint: 'awaiting your response' },
        { label: 'Orders to Process', value: `${orderRows.filter((item: any) => item.lifecycleStatus === 'CONFIRMED').length}`, hint: 'confirmed orders' },
        { label: 'Pending Shipments', value: `${pendingShipments}`, hint: 'ready for dispatch' },
        { label: 'Low Stock Items', value: `${lowStock}`, hint: 'need restocking' }
      ];

      this.operationalAlerts = [
        {
          title: `${pendingApprovals} pending approvals`,
          detail: 'Product and quotation approvals awaiting review.',
          route: '/admin/approvals/dashboard'
        },
        {
          title: `${lowStock} low stock positions`,
          detail: 'Inventory items below reorder level need attention.',
          route: '/supplier/inventory'
        },
        {
          title: `${pendingShipments} pending shipments`,
          detail: 'Orders ready for shipment creation and dispatch.',
          route: '/supplier/shipments'
        },
        {
          title: `${orderRows.filter((item: any) => item.lifecycleStatus === 'PENDING').length} new orders`,
          detail: 'New orders requiring confirmation and processing.',
          route: '/supplier/orders'
        }
      ];

      this.recentExecutions = [
        ...quotationRows.map((item: any) => ({
          code: item.quotationCode,
          type: 'Quotation',
          party: item.companyName || '-',
          status: item.status,
          route: `/supplier/quotations/details/${item.id}`
        })),
        ...orderRows.map((item: any) => ({
          code: item.orderCode,
          type: 'Order',
          party: item.companyName || '-',
          status: `${item.lifecycleStatus}`,
          route: `/supplier/orders/details/${item.id}`
        })),
        ...shipmentRows.map((item: any) => ({
          code: item.shipmentCode,
          type: 'Shipment',
          party: item.companyName || '-',
          status: item.shipmentStatus,
          route: `/supplier/shipments/details/${item.id}`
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