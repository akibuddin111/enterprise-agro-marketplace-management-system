import { Component, OnInit } from '@angular/core';

import { ProductAttributeValueRecord } from '../../product-attribute-value.model';
import { ProductAttributeValueService } from '../../product-attribute-value.service';

@Component({
  selector: 'app-product-attribute-value-list',
  templateUrl: './product-attribute-value-list.component.html',
  styleUrls: ['./product-attribute-value-list.component.css']
})
export class ProductAttributeValueListComponent implements OnInit {
  attributeValues: ProductAttributeValueRecord[] = [];

  constructor(private productAttributeValueService: ProductAttributeValueService) {}

  ngOnInit(): void {
    this.productAttributeValueService
      .getProductAttributeValues()
      .subscribe((attributeValues) => (this.attributeValues = attributeValues));
  }
}
