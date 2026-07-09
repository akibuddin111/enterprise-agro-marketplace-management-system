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

interface KpiCard {
  label: string;
  value: string;
  trend: string;
  description: string;
  icon: string;
  accent: string;
  positive: boolean;
}

interface ProgressItem {
  label: string;
  value: number;
  displayValue: string;
  color: string;
}

interface ApprovalItem {
  label: string;
  count: number;
  detail: string;
  icon: string;
  color: string;
  route: string;
}

interface ActivityItem {
  title: string;
  detail: string;
  time: string;
  icon: string;
  color: string;
  route: string;
}

interface AlertItem {
  title: string;
  detail: string;
  severity: string;
  icon: string;
  color: string;
  route: string;
}

interface AdminAction {
  label: string;
  helper: string;
  route: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  liveDataUnavailable = false;
  pendingApprovalCount = 12;

  kpiCards: KpiCard[] = this.getFallbackKpis();

  revenueTrend = [
    { label: 'Jan', value: 42 },
    { label: 'Feb', value: 55 },
    { label: 'Mar', value: 49 },
    { label: 'Apr', value: 68 },
    { label: 'May', value: 74 },
    { label: 'Jun', value: 91 },
    { label: 'Jul', value: 84 }
  ];

  weeklyOrders = [
    { label: 'Sat', value: 56 },
    { label: 'Sun', value: 72 },
    { label: 'Mon', value: 64 },
    { label: 'Tue', value: 88 },
    { label: 'Wed', value: 78 },
    { label: 'Thu', value: 96 },
    { label: 'Fri', value: 52 }
  ];

  companiesByType: Array<{ label: string; value: number; color: string }> = [
    { label: 'Buyer companies', value: 68, color: '#0ea5e9' },
    { label: 'Vendor companies', value: 27, color: '#10b981' },
    { label: 'Platform entities', value: 5, color: '#f59e0b' }
  ];

  workloadItems: ProgressItem[] = [
    { label: 'Approval SLA', value: 82, displayValue: '82%', color: '#10b981' },
    { label: 'Order fulfillment', value: 74, displayValue: '74%', color: '#0ea5e9' },
    { label: 'Invoice collection', value: 68, displayValue: '68%', color: '#8b5cf6' },
    { label: 'Shipment readiness', value: 88, displayValue: '88%', color: '#f59e0b' }
  ];

  distributionItems: ProgressItem[] = [
    { label: 'Dhaka division', value: 88, displayValue: '1,248 orders', color: '#10b981' },
    { label: 'Chattogram division', value: 72, displayValue: '892 orders', color: '#0ea5e9' },
    { label: 'Rajshahi division', value: 57, displayValue: '704 orders', color: '#f59e0b' },
    { label: 'Khulna division', value: 43, displayValue: '526 orders', color: '#8b5cf6' }
  ];

  approvalItems: ApprovalItem[] = [
    { label: 'Vendor onboarding', count: 8, detail: 'KYC and trade documents', icon: 'bi bi-buildings', color: 'emerald', route: '/admin/approvals/dashboard' },
    { label: 'Product publishing', count: 14, detail: 'Catalog quality review', icon: 'bi bi-box-seam', color: 'blue', route: '/admin/products' },
    { label: 'Finance checks', count: 5, detail: 'Payment verification', icon: 'bi bi-credit-card', color: 'purple', route: '/admin/payments' }
  ];

  categoryPerformance = [
    { label: 'Seeds & Inputs', value: 92, amount: 'BDT 4.8M', color: '#10b981', icon: 'bi bi-flower1' },
    { label: 'Fresh Produce', value: 78, amount: 'BDT 3.6M', color: '#84cc16', icon: 'bi bi-basket2' },
    { label: 'Farm Machinery', value: 64, amount: 'BDT 2.9M', color: '#0ea5e9', icon: 'bi bi-gear-wide-connected' },
    { label: 'Fertilizers', value: 52, amount: 'BDT 2.1M', color: '#f59e0b', icon: 'bi bi-droplet-half' }
  ];

  inventoryRisks = [
    { name: 'Hybrid rice seed BR-29', location: 'Gazipur Hub', stock: 12, level: 18, severity: 'Critical' },
    { name: 'Organic urea 50kg', location: 'Bogura Hub', stock: 28, level: 34, severity: 'High' },
    { name: 'Drip irrigation kit', location: 'Jashore Hub', stock: 44, level: 52, severity: 'Watch' }
  ];

  shipmentStatus = [
    { label: 'In transit', value: 48, icon: 'bi bi-truck', color: 'blue' },
    { label: 'At hub', value: 19, icon: 'bi bi-box2', color: 'purple' },
    { label: 'Delayed', value: 6, icon: 'bi bi-clock-history', color: 'amber' },
    { label: 'Delivered today', value: 31, icon: 'bi bi-check2-circle', color: 'emerald' }
  ];

  invoiceStatus = [
    { label: 'Collected', value: 'BDT 8.4M', width: 82, color: '#10b981' },
    { label: 'Due this week', value: 'BDT 1.7M', width: 48, color: '#f59e0b' },
    { label: 'Overdue', value: 'BDT 620K', width: 24, color: '#ef4444' }
  ];

  topVendors = [
    { name: 'GreenField Agro Ltd.', category: 'Seeds & Inputs', score: 98, revenue: 'BDT 1.84M', initials: 'GA' },
    { name: 'HarvestLink Traders', category: 'Fresh Produce', score: 96, revenue: 'BDT 1.42M', initials: 'HT' },
    { name: 'Delta Farm Systems', category: 'Machinery', score: 94, revenue: 'BDT 1.18M', initials: 'DF' },
    { name: 'Bengal Crop Care', category: 'Fertilizers', score: 91, revenue: 'BDT 940K', initials: 'BC' }
  ];

  recentActivities: ActivityItem[] = this.getFallbackActivities();
  priorityAlerts: AlertItem[] = this.getFallbackAlerts();

  adminActions: AdminAction[] = [
    { label: 'Manage Users', helper: 'Roles and access', route: '/admin/users', icon: 'bi bi-people', color: 'blue' },
    { label: 'Review Approvals', helper: 'Clear pending queue', route: '/admin/approvals/dashboard', icon: 'bi bi-patch-check', color: 'emerald' },
    { label: 'View Companies', helper: 'Buyer and vendor orgs', route: '/admin/companies', icon: 'bi bi-buildings', color: 'cyan' },
    { label: 'Product Catalog', helper: 'Quality and publishing', route: '/admin/products', icon: 'bi bi-box-seam', color: 'lime' },
    { label: 'Inventory Monitor', helper: 'Stock and warehouses', route: '/admin/inventory-levels', icon: 'bi bi-boxes', color: 'amber' },
    { label: 'Finance Review', helper: 'Invoices and payments', route: '/admin/invoices', icon: 'bi bi-wallet2', color: 'purple' },
    { label: 'Shipment Desk', helper: 'Track delivery lanes', route: '/admin/shipments', icon: 'bi bi-truck', color: 'red' },
    { label: 'Reports', helper: 'Platform intelligence', route: '/admin/reports/dashboard', icon: 'bi bi-graph-up-arrow', color: 'indigo' }
  ];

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
    this.loadAdminData();
  }

  private loadAdminData(): void {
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
      const hasLiveData = [companyRows, vendorRows, productRows, orderRows, invoiceRows, paymentRows, shipmentRows, approvalRows, inventoryRows]
        .some((rows) => rows.length > 0);

      this.liveDataUnavailable = !hasLiveData;
      if (!hasLiveData) {
        return;
      }

      const vendorCompanies = companyRows.filter((item: any) => item.companyType === 'VENDOR').length || vendorRows.length;
      const buyerCompanies = companyRows.filter((item: any) => item.companyType === 'BUYER').length;
      const platformCompanies = companyRows.filter((item: any) => item.companyType === 'PLATFORM').length;
      const approvedProducts = productRows.filter((item: any) => item.approvalStatus === 'APPROVED').length;
      const pendingProducts = productRows.filter((item: any) => item.approvalStatus !== 'APPROVED').length;
      const invoiceValue = invoiceRows.reduce((sum: number, item: any) => sum + Number(item.grandTotal || 0), 0);
      const paymentValue = paymentRows.reduce((sum: number, item: any) => sum + Number(item.amount || 0), 0);
      const lowStock = inventoryRows.filter((item: any) => Number(item.availableQty || 0) <= Number(item.reorderLevel || 0)).length;
      const dueInvoices = invoiceRows.filter((item: any) => Number(item.dueTotal || 0) > 0).length;
      const activeShipments = shipmentRows.filter((item: any) => item.shipmentStatus === 'IN_TRANSIT' || item.shipmentStatus === 'DISPATCHED').length;
      const pendingShipments = shipmentRows.filter((item: any) => item.shipmentStatus === 'PENDING').length;
      const pendingOrders = orderRows.filter((item: any) => item.lifecycleStatus === 'PENDING' || item.status === 'PENDING').length;
      const pendingApprovals = approvalRows.filter((item: any) => item.approvalStatus === 'PENDING').length;

      this.pendingApprovalCount = pendingApprovals + pendingProducts;

      this.kpiCards = [
        this.kpi('Vendor Companies', vendorCompanies, '+5.4%', 'Verified supply partners', 'bi bi-shop', 'blue'),
        this.kpi('Buyer Companies', buyerCompanies, '+11.6%', 'Active procurement teams', 'bi bi-people', 'emerald'),
        this.kpi('Platform Products', approvedProducts, `+${pendingProducts} review`, 'Approved marketplace listings', 'bi bi-box-seam', 'amber'),
        this.kpi('Platform Revenue', `BDT ${invoiceValue.toLocaleString()}`, '+14.8%', 'Gross invoiced value', 'bi bi-graph-up-arrow', 'cyan')
      ];

      const companyTotal = Math.max(companyRows.length, 1);
      this.companiesByType = [
        { label: 'Buyer companies', value: Math.round((buyerCompanies / companyTotal) * 100), color: '#0ea5e9' },
        { label: 'Vendor companies', value: Math.round((vendorCompanies / companyTotal) * 100), color: '#10b981' },
        { label: 'Platform entities', value: Math.round((platformCompanies / companyTotal) * 100), color: '#f59e0b' }
      ];

      this.approvalItems = [
        { label: 'Vendor onboarding', count: vendorRows.filter((item: any) => item.approvalStatus !== 'APPROVED').length, detail: 'KYC and trade documents', icon: 'bi bi-buildings', color: 'emerald', route: '/admin/approvals/dashboard' },
        { label: 'Product publishing', count: pendingProducts, detail: 'Catalog quality review', icon: 'bi bi-box-seam', color: 'blue', route: '/admin/products' },
        { label: 'Finance checks', count: paymentRows.filter((item: any) => item.verificationStatus !== 'VERIFIED').length, detail: 'Payment verification', icon: 'bi bi-credit-card', color: 'purple', route: '/admin/payments' }
      ];

      this.workloadItems = [
        { label: 'Approval SLA', value: this.scoreFromCount(pendingApprovals), displayValue: `${this.scoreFromCount(pendingApprovals)}%`, color: '#10b981' },
        { label: 'Order fulfillment', value: this.scoreFromCount(pendingOrders), displayValue: `${this.scoreFromCount(pendingOrders)}%`, color: '#0ea5e9' },
        { label: 'Invoice collection', value: invoiceValue > 0 ? Math.min(Math.round((paymentValue / invoiceValue) * 100), 100) : 0, displayValue: invoiceValue > 0 ? `${Math.min(Math.round((paymentValue / invoiceValue) * 100), 100)}%` : '0%', color: '#8b5cf6' },
        { label: 'Shipment readiness', value: this.scoreFromCount(pendingShipments), displayValue: `${this.scoreFromCount(pendingShipments)}%`, color: '#f59e0b' }
      ];

      const liveActivities = this.buildLiveActivities(orderRows, invoiceRows, paymentRows, vendorRows, shipmentRows);
      if (liveActivities.length > 0) {
        this.recentActivities = liveActivities;
      }

      this.priorityAlerts = [
        { title: `${lowStock} inventory positions at risk`, detail: 'Review warehouse reorder points before new quotations are accepted.', severity: lowStock > 5 ? 'Critical' : 'High', icon: 'bi bi-box-seam', color: 'red', route: '/admin/inventory-levels' },
        { title: `${this.pendingApprovalCount} approval tasks waiting`, detail: 'Vendor and product reviews are approaching the operating SLA.', severity: 'High', icon: 'bi bi-patch-exclamation', color: 'amber', route: '/admin/approvals/dashboard' },
        { title: `${dueInvoices} invoices require follow-up`, detail: 'Outstanding buyer receivables need finance team attention.', severity: 'Medium', icon: 'bi bi-receipt-cutoff', color: 'purple', route: '/admin/invoices' }
      ];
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

  private kpi(label: string, value: string | number, trend: string, description: string, icon: string, accent: string, positive = true): KpiCard {
    return { label, value: String(value), trend, description, icon, accent, positive };
  }

  private scoreFromCount(count: number): number {
    return Math.max(45, 96 - Math.min(count * 3, 51));
  }

  private buildLiveActivities(orders: any[], invoices: any[], payments: any[], vendors: any[], shipments: any[]): ActivityItem[] {
    return [
      ...orders.map((item: any) => ({
        title: `Order ${item.orderCode || item.id || ''} created`,
        detail: item.companyName || 'Marketplace buyer',
        time: 'Recent',
        icon: 'bi bi-bag-check',
        color: 'blue',
        route: `/admin/orders/details/${item.id}`
      })),
      ...payments.map((item: any) => ({
        title: `Payment ${item.paymentCode || item.id || ''} pending`,
        detail: item.companyName || 'Finance verification',
        time: 'Recent',
        icon: 'bi bi-credit-card',
        color: 'purple',
        route: `/admin/payments/details/${item.id}`
      })),
      ...vendors.map((item: any) => ({
        title: `${item.companyName || item.vendorName || 'New vendor'} joined`,
        detail: 'Vendor onboarding',
        time: 'Recent',
        icon: 'bi bi-buildings',
        color: 'emerald',
        route: '/admin/vendors'
      })),
      ...shipments.filter((item: any) => item.shipmentStatus === 'DELAYED').map((item: any) => ({
        title: `Shipment ${item.shipmentCode || item.id || ''} delayed`,
        detail: 'Delivery lane requires attention',
        time: 'Recent',
        icon: 'bi bi-truck',
        color: 'red',
        route: `/admin/shipments/details/${item.id}`
      })),
      ...invoices.map((item: any) => ({
        title: `Invoice ${item.invoiceCode || item.id || ''} issued`,
        detail: item.companyName || 'Buyer invoice',
        time: 'Recent',
        icon: 'bi bi-receipt',
        color: 'amber',
        route: `/admin/invoices/details/${item.id}`
      }))
    ].slice(0, 6);
  }

  private getFallbackKpis(): KpiCard[] {
    return [
      this.kpi('Vendor Companies', '86', '+5.4%', 'Verified supply partners', 'bi bi-shop', 'blue'),
      this.kpi('Buyer Companies', '159', '+11.6%', 'Active procurement teams', 'bi bi-people', 'emerald'),
      this.kpi('Platform Products', '1,842', '+76 review', 'Approved marketplace listings', 'bi bi-box-seam', 'amber'),
      this.kpi('Platform Revenue', 'BDT 12.8M', '+14.8%', 'Gross invoiced value', 'bi bi-graph-up-arrow', 'cyan')
    ];
  }

  private getFallbackActivities(): ActivityItem[] {
    return [
      { title: 'Order PO-10428 created', detail: 'Rahman Agro Distribution', time: '8 min ago', icon: 'bi bi-bag-check', color: 'blue', route: '/admin/orders' },
      { title: 'Payment verification pending', detail: 'BDT 184,000 from FreshMart', time: '24 min ago', icon: 'bi bi-credit-card', color: 'purple', route: '/admin/payments' },
      { title: 'Green Valley Seeds joined', detail: 'Vendor onboarding submitted', time: '42 min ago', icon: 'bi bi-buildings', color: 'emerald', route: '/admin/vendors' },
      { title: '12 products waiting approval', detail: 'Seeds and irrigation catalog', time: '1 hr ago', icon: 'bi bi-box-seam', color: 'amber', route: '/admin/products' },
      { title: 'Shipment SH-8821 delayed', detail: 'Weather disruption near Bogura', time: '2 hrs ago', icon: 'bi bi-truck', color: 'red', route: '/admin/shipments' }
    ];
  }

  private getFallbackAlerts(): AlertItem[] {
    return [
      { title: 'Critical stock exposure', detail: 'Seven high-demand SKUs may stock out within 48 hours.', severity: 'Critical', icon: 'bi bi-box-seam', color: 'red', route: '/admin/inventory-levels' },
      { title: 'Approval SLA at risk', detail: 'Vendor KYC queue has five items older than 24 hours.', severity: 'High', icon: 'bi bi-patch-exclamation', color: 'amber', route: '/admin/approvals/dashboard' },
      { title: 'Invoice collection follow-up', detail: 'BDT 620K is overdue across four buyer companies.', severity: 'Medium', icon: 'bi bi-receipt-cutoff', color: 'purple', route: '/admin/invoices' }
    ];
  }

  getCompanyChartBackground(): string {
    let start = 0;
    const segments = this.companiesByType.map((segment) => {
      const end = start + (segment.value / 100) * 360;
      const chunk = `${segment.color} ${start}deg ${end}deg`;
      start = end;
      return chunk;
    });
    return `conic-gradient(${segments.join(', ')})`;
  }

  getRevenuePoints(): string {
    const maxValue = Math.max(...this.revenueTrend.map((item) => item.value), 1);
    return this.revenueTrend
      .map((item, index) => {
        const x = (index / (this.revenueTrend.length - 1)) * 100;
        const y = 96 - (item.value / maxValue) * 78;
        return `${x},${y}`;
      })
      .join(' ');
  }
}
