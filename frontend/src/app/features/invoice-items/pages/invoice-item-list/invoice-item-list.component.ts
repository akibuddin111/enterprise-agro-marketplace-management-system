import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { InvoiceItemRecord } from '../../invoice-item.model';
import { InvoiceItemService } from '../../invoice-item.service';

@Component({
  selector: 'app-invoice-item-list',
  templateUrl: './invoice-item-list.component.html',
  styleUrls: ['./invoice-item-list.component.css']
})
export class InvoiceItemListComponent implements OnInit {
  invoiceId?: number;
  items: InvoiceItemRecord[] = [];

  constructor(private route: ActivatedRoute, private invoiceItemService: InvoiceItemService) {}

  ngOnInit(): void {
    this.invoiceId = Number(this.route.snapshot.paramMap.get('invoiceId')) || undefined;
    this.invoiceItemService.getInvoiceItems(this.invoiceId).subscribe((items) => (this.items = items));
  }
}
