import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { BuyerRecord, BuyerType, BuyerStatus } from '../../buyer.model';
import { BuyerService } from '../../buyer.service';

@Component({
  selector: 'app-buyer-edit',
  templateUrl: './buyer-edit.component.html',
  styleUrls: ['./buyer-edit.component.css']
})
export class BuyerEditComponent implements OnInit {
  buyerForm: FormGroup;
  isSubmitting = false;
  buyerId?: number;
  buyerCode?: string;

  buyerTypes: BuyerType[] = ['RETAILER', 'WHOLESALER', 'DEALER', 'AGRO_FARM', 'NGO', 'INSTITUTION'];
  buyerStatuses: BuyerStatus[] = ['PENDING', 'ACTIVE', 'INACTIVE', 'SUSPENDED'];

  constructor(
    private fb: FormBuilder,
    private buyerService: BuyerService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: SweetAlertService
  ) {
    this.buyerForm = this.fb.group({
      buyerName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(180)]],
      buyerType: ['RETAILER', Validators.required],
      contactPerson: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(160)]],
      phone: ['', [Validators.required, Validators.pattern(/^\\+?[0-9]{10,15}$/)]],
      email: ['', [Validators.email, Validators.maxLength(160)]],
      address: ['', [Validators.maxLength(500)]],
      district: ['', [Validators.maxLength(80)]],
      division: ['', [Validators.maxLength(80)]],
      tradeLicenseNo: ['', [Validators.maxLength(120)]],
      tinNo: ['', [Validators.maxLength(120)]],
      status: ['PENDING', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.buyerId = Number(id);
      this.loadBuyer();
    } else {
      this.router.navigate(['/admin/buyers/list']);
    }
  }

  loadBuyer(): void {
    if (this.buyerId) {
      this.buyerService.getBuyerById(this.buyerId).subscribe({
        next: (buyer) => {
          this.buyerCode = buyer.buyerCode;
          this.buyerForm.patchValue({
            buyerName: buyer.buyerName,
            buyerType: buyer.buyerType,
            contactPerson: buyer.contactPerson,
            phone: buyer.phone,
            email: buyer.email || '',
            address: buyer.address || '',
            district: buyer.district || '',
            division: buyer.division || '',
            tradeLicenseNo: buyer.tradeLicenseNo || '',
            tinNo: buyer.tinNo || '',
            status: buyer.status
          });
        },
        error: (error) => {
          console.error('Error loading buyer:', error);
          this.alertService.error('Failed to load buyer details.');
          this.router.navigate(['/admin/buyers/list']);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.buyerForm.invalid || this.isSubmitting || !this.buyerId) {
      this.buyerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const payload: BuyerRecord = {
      buyerCode: this.buyerCode,
      buyerName: this.buyerForm.value.buyerName,
      buyerType: this.buyerForm.value.buyerType,
      contactPerson: this.buyerForm.value.contactPerson,
      phone: this.buyerForm.value.phone,
      email: this.buyerForm.value.email || undefined,
      address: this.buyerForm.value.address || undefined,
      district: this.buyerForm.value.district || undefined,
      division: this.buyerForm.value.division || undefined,
      tradeLicenseNo: this.buyerForm.value.tradeLicenseNo || undefined,
      tinNo: this.buyerForm.value.tinNo || undefined,
      status: this.buyerForm.value.status
    };

    this.buyerService.updateBuyer(this.buyerId, payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.alertService.success('Buyer updated successfully.').then(() => this.router.navigate(['/admin/buyers/list']));
      },
      error: (error) => {
        console.error('Error updating buyer:', error);
        this.isSubmitting = false;
        this.alertService.error('Failed to update buyer. Please try again.');
      }
    });
  }

  onReset(): void {
    this.loadBuyer();
  }

  onCancel(): void {
    this.router.navigate(['/admin/buyers/list']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.buyerForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  getErrorMessage(fieldName: string): string {
    const field = this.buyerForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return 'This field is required';
    if (field.errors['minlength']) return `Minimum length is ${field.errors['minlength'].requiredLength}`;
    if (field.errors['maxlength']) return `Maximum length is ${field.errors['maxlength'].requiredLength}`;
    if (field.errors['email']) return 'Invalid email format';
    if (field.errors['pattern']) return 'Invalid phone number format';

    return 'Invalid input';
  }
}
