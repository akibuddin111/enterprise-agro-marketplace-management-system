import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { OrderItemRecord } from '../../order-item.model';
import { OrderItemService } from '../../order-item.service';

@Component({
  selector: 'app-order-item-list',
  templateUrl: './order-item-list.component.html',
  styleUrls: ['./order-item-list.component.css']
})
export class OrderItemListComponent implements OnInit {
  orderId?: number;
  items: OrderItemRecord[] = [];

  constructor(private route: ActivatedRoute, private orderItemService: OrderItemService) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.paramMap.get('orderId')) || undefined;
    this.orderItemService.getOrderItems(this.orderId).subscribe((items) => (this.items = items));
  }
}
