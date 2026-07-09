import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleRedirectService {
  constructor(private router: Router) {}

  /**
   * Get the default redirect route for a given user type
   * @param userType - The user type from auth service
   * @returns The route path to redirect to
   */
  getRedirectRoute(userType: string): string {
    switch (userType) {
      case 'VENDOR_ORGANIZATION':
        return '/supplier/dashboard';
      case 'BUYER_COMPANY_STAFF':
        return '/'; // Redirect buyers to landing page
      case 'SUPER_ADMIN':
      case 'ADMIN_STAFF':
        return '/admin/dashboard';
      default:
        return '/admin/dashboard'; // Default fallback
    }
  }

  /**
   * Redirect the user based on their user type
   * @param userType - The user type from auth service
   */
  redirectBasedOnRole(userType: string): void {
    const route = this.getRedirectRoute(userType);
    this.router.navigate([route]);
  }

  /**
   * Get the role category for routing purposes
   * @param userType - The user type from auth service
   * @returns The role category: 'supplier', 'buyer', or 'admin'
   */
  getRoleCategory(userType: string): 'supplier' | 'buyer' | 'admin' {
    switch (userType) {
      case 'VENDOR_ORGANIZATION':
        return 'supplier';
      case 'BUYER_COMPANY_STAFF':
        return 'buyer';
      case 'SUPER_ADMIN':
      case 'ADMIN_STAFF':
        return 'admin';
      default:
        return 'admin';
    }
  }

  /**
   * Check if a user type is a supplier role
   * @param userType - The user type from auth service
   */
  isSupplierRole(userType: string): boolean {
    return userType === 'VENDOR_ORGANIZATION';
  }

  /**
   * Check if a user type is a buyer role
   * @param userType - The user type from auth service
   */
  isBuyerRole(userType: string): boolean {
    return userType === 'BUYER_COMPANY_STAFF';
  }

  /**
   * Check if a user type is an admin role
   * @param userType - The user type from auth service
   */
  isAdminRole(userType: string): boolean {
    return userType === 'SUPER_ADMIN' || userType === 'ADMIN_STAFF';
  }
}