import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { CompanyService } from '../../../companies/company.service';
import { QuotationService } from '../../../quotations/quotation.service';
import { OrderRecord } from '../../order.model';
import { OrderService } from '../../order.service';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent implements OnInit {
  order: OrderRecord = this.createDefaultOrder();
  isEditMode = false;
  private orderId?: number;

  companies: Array<{ id?: number; companyName: string }> = [];
  quotations: Array<{ id?: number; quotationCode: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
    private companyService: CompanyService,
    private quotationService: QuotationService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.companyService.getCompanies().subscribe((companies) => (this.companies = companies));
    this.quotationService.getQuotations().subscribe((quotations) => (this.quotations = quotations));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.orderId = id;
      this.orderService.getOrderById(id).subscribe((order) => {
        if (order) {
          this.order = { ...order };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.orderId
      ? this.orderService.updateOrder(this.orderId, this.order)
      : this.orderService.createOrder(this.order);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Order updated successfully.' : 'Order created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/orders/list']));
      },
      error: () => this.alertService.error('Unable to save order. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.orderId) {
      this.orderService.getOrderById(this.orderId).subscribe((order) => {
        this.order = order ? { ...order } : this.createDefaultOrder();
      });
      return;
    }

    this.order = this.createDefaultOrder();
  }

  cancel(): void {
    this.router.navigate(['/admin/orders/list']);
  }

  get availableApprovalStatuses(): OrderRecord['approvalStatus'][] {
    const transitions: Record<OrderRecord['approvalStatus'], OrderRecord['approvalStatus'][]> = {
      PENDING: ['PENDING', 'UNDER_REVIEW', 'REJECTED'],
      UNDER_REVIEW: ['UNDER_REVIEW', 'APPROVED', 'REJECTED'],
      APPROVED: ['APPROVED'],
      REJECTED: ['REJECTED', 'UNDER_REVIEW']
    };

    return transitions[this.order.approvalStatus];
  }

  get availableLifecycleStatuses(): OrderRecord['lifecycleStatus'][] {
    const transitions: Record<OrderRecord['lifecycleStatus'], OrderRecord['lifecycleStatus'][]> = {
      DRAFT: ['DRAFT', 'PENDING', 'CANCELLED'],
      PENDING: ['PENDING', 'CONFIRMED', 'CANCELLED'],
      CONFIRMED: ['CONFIRMED', 'PROCESSING', 'CANCELLED'],
      PROCESSING: ['PROCESSING', 'SHIPPED', 'CANCELLED'],
      SHIPPED: ['SHIPPED', 'DELIVERED', 'RETURNED'],
      DELIVERED: ['DELIVERED', 'RETURNED'],
      CANCELLED: ['CANCELLED'],
      RETURNED: ['RETURNED']
    };

    return transitions[this.order.lifecycleStatus];
  }

  private createDefaultOrder(): OrderRecord {
    return {
      orderCode: '',
      companyId: undefined,
      quotationId: undefined,
      approvalStatus: 'PENDING',
      lifecycleStatus: 'DRAFT',
      financialStatus: 'UNPAID',
      shipmentStatus: 'PENDING',
      orderDate: ''
    };
  }
}
