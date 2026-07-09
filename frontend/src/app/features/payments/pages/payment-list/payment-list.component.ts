import { Component, OnInit } from '@angular/core';

import { PaymentRecord } from '../../payment.model';
import { PaymentService } from '../../payment.service';

@Component({
  selector: 'app-payment-list',
  templateUrl: './payment-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './payment-list.component.css']
})
export class PaymentListComponent implements OnInit {
  payments: PaymentRecord[] = [];
  searchTerm = '';
  selectedStatus = 'ALL';

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }
  loadPayments(): void { this.paymentService.getPayments().subscribe((payments)=>(this.payments=payments||[])); }
  get filteredPayments(): PaymentRecord[] { const s=this.searchTerm.toLowerCase(); return this.payments.filter((p)=>(!s||[p.paymentCode,p.invoiceCode,p.companyName,p.vendorName,p.paymentMethodName,p.referenceNumber].some((v)=>(v||'').toLowerCase().includes(s)))&&(this.selectedStatus==='ALL'||p.status===this.selectedStatus)); }
  get totalCollected(): number { return this.payments.reduce((sum,p)=>sum+Number(p.amount||0),0); }
  get verifiedCount(): number { return this.payments.filter((p)=>p.verificationStatus==='VERIFIED').length; }
  get pendingVerificationCount(): number { return this.payments.filter((p)=>p.verificationStatus==='PENDING'||p.verificationStatus==='UNDER_REVIEW').length; }
  formatStatus(status:string):string{return status.replace(/_/g,' ');}
}
