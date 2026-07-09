import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthShellService } from '../services/auth-shell.service';

@Injectable({
  providedIn: 'root'
})
export class PublicGuard implements CanActivate {
  constructor(
    private authShellService: AuthShellService,
    private router: Router
  ) {}

  canActivate(): Observable<boolean> | boolean {
    // If user is already authenticated, redirect to appropriate dashboard
    if (this.authShellService.hasSession()) {
      const userType = this.authShellService.getUserType();

      if (userType === 'VENDOR_ORGANIZATION') {
        this.router.navigate(['/supplier/dashboard']);
      } else if (userType === 'BUYER_COMPANY_STAFF') {
        this.router.navigate(['/buyer/dashboard']);
      } else {
        this.router.navigate(['/admin/dashboard']);
      }

      return false;
    }

    // If not authenticated, allow access to public pages
    return true;
  }
}