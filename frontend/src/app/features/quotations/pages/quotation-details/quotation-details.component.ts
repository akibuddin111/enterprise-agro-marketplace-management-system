import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { QuotationRecord } from '../../quotation.model';
import { QuotationService } from '../../quotation.service';

@Component({
  selector: 'app-quotation-details',
  templateUrl: './quotation-details.component.html',
  styleUrls: ['./quotation-details.component.css']
})
export class QuotationDetailsComponent implements OnInit {
  quotation?: QuotationRecord;

  constructor(private route: ActivatedRoute, private quotationService: QuotationService) {}

  ngOnInit(): void {
    const quotationId = Number(this.route.snapshot.paramMap.get('id'));
    if (quotationId) {
      this.quotationService.getQuotationById(quotationId).subscribe((quotation) => (this.quotation = quotation));
    }
  }
}
