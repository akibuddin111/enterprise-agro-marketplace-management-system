import { Component, OnInit } from '@angular/core';

import { QuotationRecord } from '../../quotation.model';
import { QuotationService } from '../../quotation.service';

@Component({
  selector: 'app-quotation-list',
  templateUrl: './quotation-list.component.html',
  styleUrls: ['./quotation-list.component.css']
})
export class QuotationListComponent implements OnInit {
  quotations: QuotationRecord[] = [];

  constructor(private quotationService: QuotationService) {}

  ngOnInit(): void {
    this.quotationService.getQuotations().subscribe((quotations) => (this.quotations = quotations));
  }
}
