import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { QuotationItemRecord } from '../../quotation-item.model';
import { QuotationItemService } from '../../quotation-item.service';

@Component({
  selector: 'app-quotation-item-list',
  templateUrl: './quotation-item-list.component.html',
  styleUrls: ['./quotation-item-list.component.css']
})
export class QuotationItemListComponent implements OnInit {
  quotationId?: number;
  items: QuotationItemRecord[] = [];

  constructor(private route: ActivatedRoute, private quotationItemService: QuotationItemService) {}

  ngOnInit(): void {
    this.quotationId = Number(this.route.snapshot.paramMap.get('quotationId')) || undefined;
    this.quotationItemService.getQuotationItems(this.quotationId).subscribe((items) => (this.items = items));
  }
}
