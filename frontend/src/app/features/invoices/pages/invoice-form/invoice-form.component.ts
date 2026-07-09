import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { CompanyService } from '../../../companies/company.service';
import { OrderService } from '../../../orders/order.service';
import { InvoiceRecord } from '../../invoice.model';
import { InvoiceService } from '../../invoice.service';

@Component({
  selector: 'app-invoice-form',
  templateUrl: './invoice-form.component.html',
  styleUrls: ['./invoice-form.component.css']
})
export class InvoiceFormComponent implements OnInit {
  invoice: InvoiceRecord = this.createDefaultInvoice();
  isEditMode = false;
  private invoiceId?: number;

  orders: Array<{ id?: number; orderCode: string }> = [];
  companies: Array<{ id?: number; companyName: string }> = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private invoiceService: InvoiceService,
    private orderService: OrderService,
    private companyService: CompanyService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.orderService.getOrders().subscribe((orders) => (this.orders = orders));
    this.companyService.getCompanies().subscribe((companies) => (this.companies = companies));

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.isEditMode = true;
      this.invoiceId = id;
      this.invoiceService.getInvoiceById(id).subscribe((invoice) => {
        if (invoice) {
          this.invoice = { ...invoice };
        }
      });
    }
  }

  save(): void {
    const subtotal = this.invoice.subtotal || 0;
    const tax = this.invoice.taxTotal || 0;
    const discount = this.invoice.discountTotal || 0;
    const paid = this.invoice.paidTotal || 0;
    this.invoice.grandTotal = subtotal + tax - discount;
    this.invoice.dueTotal = this.invoice.grandTotal - paid;

    const request$ = this.isEditMode && this.invoiceId
      ? this.invoiceService.updateInvoice(this.invoiceId, this.invoice)
      : this.invoiceService.createInvoice(this.invoice);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Invoice updated successfully.' : 'Invoice created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/invoices/list']));
      },
      error: () => this.alertService.error('Unable to save invoice. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.invoiceId) {
      this.invoiceService.getInvoiceById(this.invoiceId).subscribe((invoice) => {
        this.invoice = invoice ? { ...invoice } : this.createDefaultInvoice();
      });
      return;
    }

    this.invoice = this.createDefaultInvoice();
  }

  cancel(): void {
    this.router.navigate(['/admin/invoices/list']);
  }

  get availableLifecycleStatuses(): InvoiceRecord['lifecycleStatus'][] {
    const transitions: Record<InvoiceRecord['lifecycleStatus'], InvoiceRecord['lifecycleStatus'][]> = {
      DRAFT: ['DRAFT', 'ISSUED', 'VOID'],
      ISSUED: ['ISSUED', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'VOID'],
      PARTIALLY_PAID: ['PARTIALLY_PAID', 'PAID', 'OVERDUE'],
      PAID: ['PAID'],
      OVERDUE: ['OVERDUE', 'PARTIALLY_PAID', 'PAID'],
      VOID: ['VOID']
    };

    return transitions[this.invoice.lifecycleStatus];
  }

  private createDefaultInvoice(): InvoiceRecord {
    return {
      invoiceCode: '',
      orderId: undefined,
      companyId: undefined,
      lifecycleStatus: 'DRAFT',
      financialStatus: 'UNPAID',
      invoiceDate: '',
      dueDate: '',
      subtotal: 0,
      taxTotal: 0,
      discountTotal: 0,
      grandTotal: 0,
      paidTotal: 0,
      dueTotal: 0
    };
  }
}
