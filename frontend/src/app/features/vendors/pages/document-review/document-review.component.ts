import { Component, OnInit } from '@angular/core';

import { VendorDocumentRecord } from '../../vendor.model';
import { VendorService } from '../../vendor.service';

@Component({
  selector: 'app-document-review',
  templateUrl: './document-review.component.html',
  styleUrls: ['./document-review.component.css']
})
export class DocumentReviewComponent implements OnInit {
  documents: VendorDocumentRecord[] = [];

  constructor(private vendorService: VendorService) {}

  ngOnInit(): void {
    this.vendorService.getDocumentReviewQueue().subscribe((documents) => (this.documents = documents));
  }
}
