import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductMediaRecord } from '../../product-media.model';
import { ProductMediaService } from '../../product-media.service';

@Component({
  selector: 'app-media-upload',
  templateUrl: './media-upload.component.html',
  styleUrls: ['./media-upload.component.css']
})
export class MediaUploadComponent implements OnInit {
  productId?: number;
  media: ProductMediaRecord[] = [];
  draft: ProductMediaRecord = this.createDraft();

  constructor(private route: ActivatedRoute, private router: Router, private productMediaService: ProductMediaService) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('productId')) || undefined;
    if (this.productId) {
      this.draft.productId = this.productId;
      this.loadMedia();
    }
  }

  save(): void {
    this.productMediaService.createProductMedia(this.draft).subscribe(() => {
      this.reset();
      this.loadMedia();
    });
  }

  reset(): void {
    this.draft = this.createDraft();
    this.draft.productId = this.productId;
  }

  cancel(): void {
    this.router.navigate(['/admin/products/details', this.productId]);
  }

  private loadMedia(): void {
    if (!this.productId) {
      return;
    }

    this.productMediaService.getProductMedia(this.productId).subscribe((media) => (this.media = media));
  }

  private createDraft(): ProductMediaRecord {
    return {
      productId: undefined,
      mediaType: 'IMAGE',
      mediaUrl: '',
      sortOrder: 1,
      status: 'ACTIVE'
    };
  }
}
