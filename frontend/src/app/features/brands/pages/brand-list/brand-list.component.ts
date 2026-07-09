import { Component, OnInit } from '@angular/core';

import { BrandRecord } from '../../brand.model';
import { BrandService } from '../../brand.service';

@Component({
  selector: 'app-brand-list',
  templateUrl: './brand-list.component.html',
  styleUrls: ['./brand-list.component.css']
})
export class BrandListComponent implements OnInit {
  brands: BrandRecord[] = [];

  constructor(private brandService: BrandService) {}

  ngOnInit(): void {
    this.brandService.getBrands().subscribe((brands) => (this.brands = brands));
  }
}
