import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { combineLatest } from 'rxjs';

import { Company } from '../../../companies/company.model';
import { CompanyService } from '../../../companies/company.service';
import { InvoiceRecord } from '../../../invoices/invoice.model';
import { InvoiceService } from '../../../invoices/invoice.service';
import { PaymentRecord } from '../../payment.model';
import { PaymentService } from '../../payment.service';

@Component({
  selector: 'app-payment-receipt',
  templateUrl: './payment-receipt.component.html',
  styleUrls: ['./payment-receipt.component.css']
})
export class PaymentReceiptComponent implements OnInit {
  payment?: PaymentRecord;
  invoice?: InvoiceRecord;
  company?: Company;

  constructor(
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private invoiceService: InvoiceService,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    const paymentId = Number(this.route.snapshot.paramMap.get('id'));
    if (!paymentId) {
      return;
    }

    this.paymentService.getPaymentById(paymentId).subscribe((payment) => {
      this.payment = payment;
      if (!payment) {
        return;
      }

      combineLatest([
        this.invoiceService.getInvoiceById(payment.invoiceId || 0),
        this.companyService.getCompanies()
      ]).subscribe(([invoice, companies]) => {
        this.invoice = invoice;
        this.company = companies.find((company) => company.id === payment.companyId);
        document.title = `${payment.paymentCode} Receipt | KrishiSheba`;
      });
    });
  }

  printReceipt(): void {
    window.print();
  }
}
