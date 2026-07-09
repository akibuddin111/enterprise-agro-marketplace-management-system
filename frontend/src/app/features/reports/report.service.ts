import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { ReportKpi, ReportSection } from './report.model';

const REPORT_KPIS: ReportKpi[] = [
  { label: 'GMV This Month', value: 'BDT 12.8M', delta: '+14.2%' },
  { label: 'Outstanding Receivables', value: 'BDT 2.1M', delta: '-3.4%' },
  { label: 'On-Time Dispatch Rate', value: '92%', delta: '+5.1%' },
  { label: 'Pending Approvals', value: '6', delta: '-2 today' }
];

const REPORT_SECTIONS: ReportSection[] = [
  {
    slug: 'sales',
    title: 'Sales & Order Conversion',
    subtitle: 'Buyer demand to order conversion across companies and vendors.',
    metrics: [
      { label: 'Quotations Sent', value: '48' },
      { label: 'Orders Confirmed', value: '31' },
      { label: 'Average Order Value', value: 'BDT 412K' }
    ]
  },
  {
    slug: 'finance',
    title: 'Finance Collection',
    subtitle: 'Invoice aging, payment realization, and allocation health.',
    metrics: [
      { label: 'Invoices Raised', value: '22' },
      { label: 'Collected', value: 'BDT 9.4M' },
      { label: 'Allocation Exceptions', value: '3' }
    ]
  },
  {
    slug: 'logistics',
    title: 'Logistics Performance',
    subtitle: 'Shipment execution and warehouse fulfillment rhythm.',
    metrics: [
      { label: 'Shipments Created', value: '17' },
      { label: 'In Transit', value: '5' },
      { label: 'Delayed Deliveries', value: '1' }
    ]
  }
];

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  getKpis(): Observable<ReportKpi[]> {
    return of(REPORT_KPIS);
  }

  getSections(): Observable<ReportSection[]> {
    return of(REPORT_SECTIONS);
  }

  getSectionBySlug(slug: string): Observable<ReportSection | undefined> {
    return of(REPORT_SECTIONS.find((item) => item.slug === slug));
  }
}
