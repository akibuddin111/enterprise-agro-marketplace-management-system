import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { combineLatest } from 'rxjs';

import { Company } from '../../../companies/company.model';
import { CompanyService } from '../../../companies/company.service';
import { InvoiceItemRecord } from '../../../invoice-items/invoice-item.model';
import { InvoiceItemService } from '../../../invoice-items/invoice-item.service';
import { InvoiceRecord } from '../../invoice.model';
import { InvoiceService } from '../../invoice.service';

@Component({
  selector: 'app-invoice-print',
  templateUrl: './invoice-print.component.html',
  styleUrls: ['./invoice-print.component.css']
})
export class InvoicePrintComponent implements OnInit {
  invoice?: InvoiceRecord;
  invoiceItems: InvoiceItemRecord[] = [];
  billedToCompany?: Company;

  readonly issuer = {
    companyName: 'KrishiSheba Marketplace Administration',
    addressLine: 'Plot 14, Banani Commercial Area, Dhaka 1213, Bangladesh',
    email: 'billing@krishisheba.local',
    phone: '+8801700000000',
    tradeLicenseNumber: 'TRADE-KS-2026-001',
    taxNumber: 'TIN-KS-445566'
  };

  constructor(
    private route: ActivatedRoute,
    private invoiceService: InvoiceService,
    private invoiceItemService: InvoiceItemService,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    const invoiceId = Number(this.route.snapshot.paramMap.get('id'));
    if (!invoiceId) {
      return;
    }

    combineLatest([
      this.invoiceService.getInvoiceById(invoiceId),
      this.invoiceItemService.getInvoiceItems(invoiceId),
      this.companyService.getCompanies()
    ]).subscribe(([invoice, invoiceItems, companies]) => {
      this.invoice = invoice;
      this.invoiceItems = invoiceItems;
      this.billedToCompany = companies.find((company) => company.id === invoice?.companyId);

      if (invoice?.invoiceCode) {
        document.title = `${invoice.invoiceCode} | KrishiSheba Invoice`;
      }
    });
  }

  printInvoice(): void {
    window.print();
  }
}
