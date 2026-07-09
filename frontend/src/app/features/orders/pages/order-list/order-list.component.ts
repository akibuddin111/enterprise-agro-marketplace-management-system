import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { OrderRecord } from '../../order.model';
import { OrderService } from '../../order.service';
import { AuthShellService } from '../../../../core/services/auth-shell.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './order-list.component.css']
})
export class OrderListComponent implements OnInit {
  orders: OrderRecord[] = [];
  loading = true;
  showCheckoutSuccess = false;
  searchTerm = '';
  selectedStatus = 'ALL';

  get filteredOrders(): OrderRecord[] {
    const search=this.searchTerm.toLowerCase();
    return this.orders.filter((order)=>(!search||[order.orderCode,order.companyName,order.quotationCode].some((v)=>(v||'').toLowerCase().includes(search)))&&(this.selectedStatus==='ALL'||order.lifecycleStatus===this.selectedStatus));
  }
  get totalOrderValue(): number { return this.orders.reduce((sum,order)=>sum+Number(order.grandTotal||0),0); }
  get pendingOrderCount(): number { return this.orders.filter((order)=>order.lifecycleStatus==='PENDING').length; }
  get inTransitCount(): number { return this.orders.filter((order)=>order.shipmentStatus==='IN_TRANSIT'||order.shipmentStatus==='DISPATCHED').length; }

  // Role-based navigation
  userRole = '';
  orderDetailsUrl = '';
  orderEditUrl = '';
  createOrderUrl = '';
  productsListUrl = '';

  constructor(
    private orderService: OrderService,
    private authShellService: AuthShellService,
    private alertService: SweetAlertService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Determine role-based paths
    this.userRole = this.authShellService.getUserType();
    if (this.userRole === 'BUYER_COMPANY_STAFF') {
      this.orderDetailsUrl = '/buyer/orders/details';
      this.orderEditUrl = '/buyer/orders/edit';
      this.createOrderUrl = '/buyer/orders/create';
      this.productsListUrl = '/buyer/products/list';
    } else if (this.userRole === 'VENDOR_ORGANIZATION') {
      this.orderDetailsUrl = '/supplier/orders/details';
      this.orderEditUrl = '/supplier/orders/edit';
      this.createOrderUrl = '/supplier/orders/create';
      this.productsListUrl = '/supplier/products/list';
    } else if (this.userRole === 'SUPER_ADMIN' || this.userRole === 'ADMIN_STAFF') {
      this.orderDetailsUrl = '/admin/orders/details';
      this.orderEditUrl = '/admin/orders/edit';
      this.createOrderUrl = '/admin/orders/create';
      this.productsListUrl = '/admin/products/list';
    } else {
      this.orderDetailsUrl = '/orders/details';
      this.orderEditUrl = '/orders/edit';
      this.createOrderUrl = '/orders/create';
      this.productsListUrl = '/products/list';
    }
  }

  ngOnInit(): void {
    // Check if user just completed checkout
    this.route.queryParams.subscribe(params => {
      if (params['checkout'] === 'success') {
        this.showCheckoutSuccess = true;
        console.log('User just completed checkout, showing success message');
      }
    });

    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders || [];
        this.loading = false;
        console.log('Orders loaded:', this.orders.length, 'orders');
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.orders = [];
        this.loading = false;
      }
    });
  }

  formatStatus(status: string): string {
    if (!status) return 'Unknown';
    return status.replace(/_/g, ' ');
  }

  deleteOrder(order: OrderRecord): void {
    const orderId = order.id;
    if (!orderId) return;

    this.alertService.confirmDelete(`Are you sure you want to delete order "${order.orderCode}"?`).then((result) => {
      if (!result.isConfirmed) return;

      this.orderService.deleteOrder(orderId).subscribe({
        next: () => this.loadOrders(),
        error: (error) => {
          console.error('Error deleting order:', error);
        }
      });
    });
  }

  getFinancialStatusClass(status: string): string {
    switch (status) {
      case 'PAID':
        return 'bg-success-subtle text-success';
      case 'PARTIALLY_PAID':
        return 'bg-info-subtle text-info';
      case 'UNPAID':
        return 'bg-warning-subtle text-warning';
      case 'OVERDUE':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  }

  getLifecycleStatusClass(status: string): string {
    switch (status) {
      case 'COMPLETED':
        return 'bg-success-subtle text-success';
      case 'CONFIRMED':
        return 'bg-primary-subtle text-primary';
      case 'PENDING':
        return 'bg-warning-subtle text-warning';
      case 'CANCELLED':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  }

  getShipmentStatusClass(status: string): string {
    switch (status) {
      case 'DELIVERED':
        return 'bg-success-subtle text-success';
      case 'IN_TRANSIT':
        return 'bg-info-subtle text-info';
      case 'SHIPPED':
        return 'bg-primary-subtle text-primary';
      case 'PENDING':
        return 'bg-warning-subtle text-warning';
      case 'CANCELLED':
        return 'bg-danger-subtle text-danger';
      default:
        return 'bg-secondary-subtle text-secondary';
    }
  }
}
