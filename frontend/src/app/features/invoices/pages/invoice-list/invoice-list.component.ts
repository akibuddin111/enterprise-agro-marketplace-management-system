import { Component, OnInit } from '@angular/core';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { InvoiceRecord } from '../../invoice.model';
import { InvoiceService } from '../../invoice.service';

@Component({
  selector: 'app-invoice-list',
  template: `
<div class="invoice-directory">
  <section class="summary-grid">
    <article class="summary-card">
      <span class="summary-icon"><i class="bi bi-receipt"></i></span>
      <div><small>Total invoices</small><strong>{{ invoices.length }}</strong><p>Issued financial records</p></div>
    </article>
    <article class="summary-card summary-green amount-card">
      <span class="summary-icon"><i class="bi bi-cash-stack"></i></span>
      <div><small>Invoice value</small><strong [title]="'BDT ' + (totalInvoiceValue | number:'1.0-0')">{{ formatCompactAmount(totalInvoiceValue) }}</strong><p>BDT gross value</p></div>
    </article>
    <article class="summary-card summary-amber amount-card">
      <span class="summary-icon"><i class="bi bi-hourglass-split"></i></span>
      <div><small>Amount due</small><strong [title]="'BDT ' + (totalDue | number:'1.0-0')">{{ formatCompactAmount(totalDue) }}</strong><p>BDT receivables</p></div>
    </article>
    <article class="summary-card summary-cyan">
      <span class="summary-icon"><i class="bi bi-exclamation-circle"></i></span>
      <div><small>Overdue</small><strong>{{ overdueCount }}</strong><p>Invoices needing action</p></div>
    </article>
  </section>

  <div class="message-banner" *ngIf="errorMessage">
    <i class="bi bi-exclamation-octagon-fill"></i>
    <span>{{ errorMessage }}</span>
    <button type="button" (click)="loadInvoices()">Try again</button>
  </div>

  <section class="directory-panel">
    <div class="directory-toolbar">
      <div class="toolbar-heading">
        <span class="toolbar-icon"><i class="bi bi-receipt-cutoff"></i></span>
        <div>
          <h2>Invoice Directory</h2>
          <p>{{ filteredInvoices.length }} of {{ invoices.length }} invoices displayed</p>
        </div>
      </div>

      <div class="filter-group">
        <label class="search-field">
          <i class="bi bi-search"></i>
          <input [(ngModel)]="searchTerm" placeholder="Search invoice, order or company" aria-label="Search invoices">
        </label>
        <label class="filter-select">
          <i class="bi bi-activity"></i>
          <select [(ngModel)]="selectedStatus" aria-label="Filter by invoice status">
            <option value="ALL">All statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="ISSUED">Issued</option>
            <option value="PARTIALLY_PAID">Partially paid</option>
            <option value="PAID">Paid</option>
            <option value="OVERDUE">Overdue</option>
            <option value="VOID">Void</option>
          </select>
        </label>
        <button type="button" class="clear-button" *ngIf="hasActiveFilters" (click)="clearFilters()"><i class="bi bi-x-circle"></i> Clear</button>
        <button type="button" class="toolbar-refresh" (click)="loadInvoices()" [disabled]="loading"><i class="bi bi-arrow-clockwise" [class.spinning]="loading"></i> Refresh</button>
        <a class="toolbar-add" routerLink="/admin/invoices/create"><i class="bi bi-plus-circle-fill"></i> Create Invoice</a>
      </div>
    </div>

    <div class="loading-state" *ngIf="loading">
      <span class="loading-spinner"></span>
      <strong>Loading invoice directory</strong>
      <p>Synchronizing financial records...</p>
    </div>

    <div class="invoice-table-wrap" *ngIf="!loading && filteredInvoices.length">
      <table class="invoice-table">
        <thead>
          <tr>
            <th>Invoice</th>
            <th>Company</th>
            <th>Billing</th>
            <th>Status</th>
            <th class="actions-column">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let invoice of filteredInvoices; trackBy: trackByInvoiceId">
            <td>
              <div class="invoice-identity">
                <span class="invoice-avatar"><i class="bi bi-receipt"></i></span>
                <div>
                  <strong>{{ invoice.invoiceCode }}</strong>
                  <span>{{ invoice.invoiceDate ? (invoice.invoiceDate | date:'mediumDate') : 'No invoice date' }}</span>
                  <em>{{ getOrderLabel(invoice) }}</em>
                </div>
              </div>
            </td>
            <td>
              <div class="stack-cell">
                <strong>{{ invoice.companyName || invoice.companyId || 'No company' }}</strong>
                <span>Buyer account</span>
              </div>
            </td>
            <td>
              <div class="billing-cell">
                <strong>BDT {{ (invoice.grandTotal || 0) | number:'1.0-2' }}</strong>
                <span>Due BDT {{ (invoice.dueTotal || 0) | number:'1.0-2' }}</span>
                <em>Due date: {{ invoice.dueDate ? (invoice.dueDate | date:'mediumDate') : 'Not set' }}</em>
              </div>
            </td>
            <td>
              <div class="status-cell">
                <span class="status-badge" [ngClass]="'status-' + invoice.lifecycleStatus.toLowerCase()"><span></span>{{ formatStatus(invoice.lifecycleStatus) }}</span>
                <span class="payment-badge" [ngClass]="'payment-' + invoice.financialStatus.toLowerCase()">{{ formatStatus(invoice.financialStatus) }}</span>
              </div>
            </td>
            <td class="actions-column">
              <div class="actions">
                <a class="action secondary" [routerLink]="['../details',invoice.id]" title="View invoice"><i class="bi bi-eye"></i></a>
                <a class="action" [routerLink]="['../edit',invoice.id]" title="Edit invoice"><i class="bi bi-pencil"></i></a>
                <a class="action warning" [routerLink]="['../', invoice.id, 'print']" title="Print invoice"><i class="bi bi-printer"></i></a>
                <button type="button" class="action danger" (click)="deleteInvoice(invoice)" title="Delete invoice"><i class="bi bi-trash"></i></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="empty-state" *ngIf="!loading && !filteredInvoices.length">
      <span><i class="bi bi-receipt"></i></span>
      <h3>{{ invoices.length ? 'No invoices match your filters' : 'No invoices found' }}</h3>
      <p>{{ invoices.length ? 'Adjust or clear the current search filters.' : 'Create the first invoice record.' }}</p>
      <button type="button" *ngIf="invoices.length" (click)="clearFilters()">Clear filters</button>
      <a *ngIf="!invoices.length" routerLink="/admin/invoices/create">Create invoice</a>
    </div>
  </section>
</div>
`,
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './invoice-list.component.css']
})
export class InvoiceListComponent implements OnInit {
  invoices: InvoiceRecord[] = [];
  searchTerm = '';
  selectedStatus = 'ALL';
  loading = false;
  errorMessage = '';

  constructor(
    private invoiceService: InvoiceService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadInvoices();
  }
  loadInvoices(): void {
    this.loading = true;
    this.errorMessage = '';
    this.invoiceService.getInvoices().subscribe({
      next: (invoices) => {
        this.invoices = invoices || [];
        this.loading = false;
      },
      error: () => {
        this.invoices = [];
        this.errorMessage = 'Unable to load invoices. Please try again.';
        this.loading = false;
      }
    });
  }
  get filteredInvoices(): InvoiceRecord[] {
    const s=this.searchTerm.trim().toLowerCase();
    return this.invoices.filter((i)=>(!s||[i.invoiceCode,i.orderCode,i.companyName].some((v)=>(v||'').toLowerCase().includes(s)))&&(this.selectedStatus==='ALL'||i.lifecycleStatus===this.selectedStatus));
  }
  get hasActiveFilters(): boolean { return !!this.searchTerm.trim() || this.selectedStatus !== 'ALL'; }
  get totalInvoiceValue(): number { return this.invoices.reduce((sum,i)=>sum+Number(i.grandTotal||0),0); }
  get totalDue(): number { return this.invoices.reduce((sum,i)=>sum+Number(i.dueTotal||0),0); }
  get overdueCount(): number { return this.invoices.filter((i)=>i.lifecycleStatus==='OVERDUE').length; }
  clearFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = 'ALL';
  }
  deleteInvoice(invoice: InvoiceRecord): void {
    const invoiceId = invoice.id;
    if (!invoiceId) return;

    this.alertService.confirmDelete(`Delete invoice ${invoice.invoiceCode}?`).then((result) => {
      if (!result.isConfirmed) return;

      this.errorMessage = '';
      this.invoiceService.deleteInvoice(invoiceId).subscribe({
        next: () => this.loadInvoices(),
        error: () => {
          this.errorMessage = 'Unable to delete invoice. Please try again.';
        }
      });
    });
  }
  trackByInvoiceId(index: number, invoice: InvoiceRecord): number { return invoice.id || index; }
  getOrderLabel(invoice: InvoiceRecord): string {
    if (invoice.orderCode) return invoice.orderCode;
    if (invoice.orderId) return `Order #${invoice.orderId}`;
    return 'No order linked';
  }
  formatCompactAmount(value: number): string {
    if (value >= 10000000) {
      return `${(value / 10000000).toFixed(1)}Cr`;
    }
    if (value >= 100000) {
      return `${(value / 100000).toFixed(1)}L`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toLocaleString();
  }
  formatStatus(status:string):string{return status.replace(/_/g,' ');}
}
