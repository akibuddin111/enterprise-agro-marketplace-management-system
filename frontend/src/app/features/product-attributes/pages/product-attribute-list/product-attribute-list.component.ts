import { Component, OnInit } from '@angular/core';

import { ProductAttributeRecord } from '../../product-attribute.model';
import { ProductAttributeService } from '../../product-attribute.service';

@Component({
  selector: 'app-product-attribute-list',
  templateUrl: './product-attribute-list.component.html',
  styleUrls: ['./product-attribute-list.component.css']
})
export class ProductAttributeListComponent implements OnInit {
  attributes: ProductAttributeRecord[] = [];

  constructor(private productAttributeService: ProductAttributeService) {}

  ngOnInit(): void {
    this.productAttributeService.getProductAttributes().subscribe((attributes) => (this.attributes = attributes));
  }
}
