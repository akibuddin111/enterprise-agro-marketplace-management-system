import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon, SweetAlertResult } from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class SweetAlertService {
  success(message: string, title = 'Success'): Promise<SweetAlertResult> {
    return Swal.fire(this.buildConfig(title, message, 'success'));
  }

  error(message: string, title = 'Error'): Promise<SweetAlertResult> {
    return Swal.fire(this.buildConfig(title, message, 'error'));
  }

  info(message: string, title = 'Info'): Promise<SweetAlertResult> {
    return Swal.fire(this.buildConfig(title, message, 'info'));
  }

  confirmDelete(message: string, title = 'Are you sure?'): Promise<SweetAlertResult> {
    return Swal.fire({
      title,
      text: message,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      buttonsStyling: false,
      customClass: {
        confirmButton: 'btn btn-danger',
        cancelButton: 'btn btn-outline-secondary ms-2',
        actions: 'swal-actions'
      }
    });
  }

  confirm(message: string, title = 'Please confirm'): Promise<SweetAlertResult> {
    return Swal.fire({
      title,
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      buttonsStyling: false,
      customClass: {
        confirmButton: 'btn btn-primary',
        cancelButton: 'btn btn-outline-secondary ms-2',
        actions: 'swal-actions'
      }
    });
  }

  private buildConfig(title: string, text: string, icon: SweetAlertIcon) {
    return {
      title,
      text,
      icon,
      confirmButtonText: 'OK',
      buttonsStyling: false,
      customClass: {
        confirmButton: `btn ${icon === 'error' ? 'btn-danger' : 'btn-success'}`
      }
    };
  }
}
