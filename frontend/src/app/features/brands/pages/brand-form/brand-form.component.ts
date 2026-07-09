import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { BrandRecord } from '../../brand.model';
import { BrandService } from '../../brand.service';

@Component({
  selector: 'app-brand-form',
  templateUrl: './brand-form.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './brand-form.component.css'
  ]
})
export class BrandFormComponent implements OnInit {
  brand: BrandRecord = this.createDefaultBrand();
  isEditMode = false;
  private brandId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private brandService: BrandService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.brandId = id;
      this.brandService.getBrandById(id).subscribe((brand) => {
        if (brand) {
          this.brand = { ...brand };
        }
      });
    }
  }

  save(): void {
    const request$ = this.isEditMode && this.brandId
      ? this.brandService.updateBrand(this.brandId, this.brand)
      : this.brandService.createBrand(this.brand);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'Brand updated successfully.' : 'Brand created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/brands/list']));
      },
      error: () => this.alertService.error('Unable to save brand. Please try again.')
    });
  }

  reset(): void {
    if (this.isEditMode && this.brandId) {
      this.brandService.getBrandById(this.brandId).subscribe((brand) => {
        this.brand = brand ? { ...brand } : this.createDefaultBrand();
      });
      return;
    }

    this.brand = this.createDefaultBrand();
  }

  cancel(): void {
    this.router.navigate(['/admin/brands/list']);
  }

  private createDefaultBrand(): BrandRecord {
    return {
      brandCode: 'BRD-GREENFIELD',
      brandName: 'GreenField Agro',
      description: 'Trusted agricultural inputs and farm solutions brand.',
      approvalStatus: 'PENDING',
      status: 'ACTIVE'
    };
  }
}
