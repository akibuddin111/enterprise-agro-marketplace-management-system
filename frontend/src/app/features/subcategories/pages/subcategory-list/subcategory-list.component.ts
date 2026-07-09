import { Component, OnInit } from '@angular/core';

import { SubcategoryRecord } from '../../subcategory.model';
import { SubcategoryService } from '../../subcategory.service';

@Component({
  selector: 'app-subcategory-list',
  templateUrl: './subcategory-list.component.html',
  styleUrls: ['./subcategory-list.component.css']
})
export class SubcategoryListComponent implements OnInit {
  subcategories: SubcategoryRecord[] = [];

  constructor(private subcategoryService: SubcategoryService) {}

  ngOnInit(): void {
    this.subcategoryService.getSubcategories().subscribe((items) => (this.subcategories = items));
  }
}
