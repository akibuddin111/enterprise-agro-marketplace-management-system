import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { BuyerRecord, BuyerType, BuyerStatus } from '../../buyer.model';
import { BuyerService } from '../../buyer.service';

@Component({
  selector: 'app-buyer-create',
  templateUrl: './buyer-create.component.html',
  styleUrls: [
    '../../../../shared/styles/compact-entity-form.css',
    './buyer-create.component.css'
  ]
})
export class BuyerCreateComponent {
  buyerForm: FormGroup;
  isSubmitting = false;

  buyerTypes: BuyerType[] = ['RETAILER', 'WHOLESALER', 'DEALER', 'AGRO_FARM', 'NGO', 'INSTITUTION'];
  buyerStatuses: BuyerStatus[] = ['PENDING', 'ACTIVE', 'INACTIVE', 'SUSPENDED'];

  constructor(
    private fb: FormBuilder,
    private buyerService: BuyerService,
    private router: Router,
    private alertService: SweetAlertService
  ) {
    const defaults = this.createDefaultBuyer();
    this.buyerForm = this.fb.group({
      buyerName: [defaults.buyerName, [Validators.required, Validators.minLength(2), Validators.maxLength(180)]],
      buyerType: [defaults.buyerType, Validators.required],
      contactPerson: [defaults.contactPerson, [Validators.required, Validators.minLength(2), Validators.maxLength(160)]],
      phone: [defaults.phone, [Validators.maxLength(160)]],
      email: [defaults.email, [Validators.email, Validators.maxLength(160)]],
      address: [defaults.address, [Validators.maxLength(500)]],
      district: [defaults.district, [Validators.maxLength(80)]],
      division: [defaults.division, [Validators.maxLength(80)]],
      tradeLicenseNo: [defaults.tradeLicenseNo, [Validators.maxLength(120)]],
      tinNo: [defaults.tinNo, [Validators.maxLength(120)]],
      status: [defaults.status, Validators.required]
    });
  }

  onSubmit(): void {
    if (this.buyerForm.invalid || this.isSubmitting) {
      this.buyerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const payload: BuyerRecord = {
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

    this.buyerService.createBuyer(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.alertService.success('Buyer created successfully.').then(() => this.router.navigate(['/admin/buyers/list']));
      },
      error: (error) => {
        console.error('Error creating buyer:', error);
        this.isSubmitting = false;
        this.alertService.error('Failed to create buyer. Please try again.');
      }
    });
  }

  onReset(): void {
    this.buyerForm.reset(this.createDefaultBuyer());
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

  private createDefaultBuyer(): BuyerRecord {
    return {
      buyerName: 'FreshMart Agro Traders',
      buyerType: 'RETAILER',
      contactPerson: 'Rahim Uddin',
      phone: '+8801711000000',
      email: 'contact@freshmartagro.com',
      address: '12 Kawran Bazar Commercial Area',
      district: 'Dhaka',
      division: 'Dhaka',
      tradeLicenseNo: 'TRD-BUY-2026-001',
      tinNo: 'TIN-BUY-2026-001',
      status: 'PENDING'
    };
  }
}
