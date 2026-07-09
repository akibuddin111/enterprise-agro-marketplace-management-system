import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { InvoiceRecord } from '../../invoice.model';
import { InvoiceService } from '../../invoice.service';

@Component({
  selector: 'app-invoice-details',
  templateUrl: './invoice-details.component.html',
  styleUrls: ['./invoice-details.component.css']
})
export class InvoiceDetailsComponent implements OnInit {
  invoice?: InvoiceRecord;
  loading = true;
  errorMessage = '';
  private invoiceId = 0;

  constructor(private route: ActivatedRoute, private invoiceService: InvoiceService) {}

  ngOnInit(): void {
    this.invoiceId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadInvoice();
  }

  loadInvoice(): void {
    if (!this.invoiceId) {
      this.errorMessage = 'Invoice record could not be found.';
      this.loading = false;
      return;
    }

    this.loading = !this.invoice;
    this.errorMessage = '';
    this.invoiceService.getInvoiceById(this.invoiceId).subscribe({
      next: (invoice) => {
        this.invoice = invoice;
        this.loading = false;
        if (!invoice) {
          this.errorMessage = 'Invoice record could not be found.';
        }
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = error.error?.message || 'Unable to load invoice details.';
      }
    });
  }

  get paymentProgress(): number {
    const total = Number(this.invoice?.grandTotal || 0);
    const paid = Number(this.invoice?.paidTotal || 0);
    return total > 0 ? Math.min(Math.round((paid / total) * 100), 100) : 0;
  }

  get dueDateMessage(): string {
    if (!this.invoice?.dueDate) {
      return 'No due date assigned';
    }
    if (Number(this.invoice.dueTotal || 0) <= 0) {
      return 'Invoice settled';
    }

    const due = new Date(this.invoice.dueDate);
    const today = new Date();
    due.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const days = Math.ceil((due.getTime() - today.getTime()) / 86400000);

    if (days < 0) {
      return `${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'} overdue`;
    }
    if (days === 0) {
      return 'Due today';
    }
    return `${days} day${days === 1 ? '' : 's'} remaining`;
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  formatAmount(value?: number): string {
    const amount = Number(value || 0);
    if (amount >= 10000000) {
      return `${(amount / 10000000).toFixed(1)}Cr`;
    }
    if (amount >= 100000) {
      return `${(amount / 100000).toFixed(1)}L`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(1)}K`;
    }
    return amount.toLocaleString();
  }
}
