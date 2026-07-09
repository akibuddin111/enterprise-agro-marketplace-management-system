import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthShellService } from '../services/auth-shell.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authShellService: AuthShellService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> | boolean {
    if (!this.authShellService.hasSession()) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    const allowedRoles = route.data?.['allowedRoles'] as string[];

    // If no roles specified, allow access
    if (!allowedRoles || allowedRoles.length === 0) {
      return true;
    }

    // Check if user has any of the required roles
    const hasAccess = this.authShellService.hasAnyRole(allowedRoles);

    if (!hasAccess) {
      // Redirect to appropriate dashboard based on user role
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

    return true;
  }
}

// Factory function for creating guards with specific roles
export function roleGuard(...allowedRoles: string[]) {
  return {
    canActivate: [RoleGuard],
    data: { allowedRoles }
  };
}