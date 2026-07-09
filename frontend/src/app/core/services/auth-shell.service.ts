import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { of } from 'rxjs';

export interface SessionSnapshot {
  token: string | null;
  displayName: string;
  roleLabel: string;
  email: string;
  userId: number | null;
  userCode: string;
  userType: string;
  roles: string[];
  permissions: string[];
  expiresAt: string | null;
}

export interface LoginRequest {
  roleKey: string;
}

interface LoginProfile {
  roleKey: string;
  token: string;
  userId: number;
  userCode: string;
  displayName: string;
  email: string;
  roleLabel: string;
  userType: string;
  roles: string[];
  permissions: string[];
  expiresAt: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthShellService {
  private readonly tokenKey = 'krishisheba_token';
  private readonly manualLoginModeKey = 'krishisheba_manual_login_mode';
  private readonly displayNameKey = 'krishisheba_display_name';
  private readonly roleLabelKey = 'krishisheba_role_label';
  private readonly emailKey = 'krishisheba_email';
  private readonly userIdKey = 'krishisheba_user_id';
  private readonly userCodeKey = 'krishisheba_user_code';
  private readonly userTypeKey = 'krishisheba_user_type';
  private readonly rolesKey = 'krishisheba_roles';
  private readonly permissionsKey = 'krishisheba_permissions';
  private readonly expiresAtKey = 'krishisheba_expires_at';
  private readonly loginProfiles: LoginProfile[] = [
    {
      roleKey: 'SUPER_ADMIN',
      token: 'dev-super-admin-session',
      userId: 1,
      userCode: 'SUPER_ADMIN',
      displayName: 'Super Admin',
      email: 'mariam@krishisheba.local',
      roleLabel: 'Super Admin',
      userType: 'SUPER_ADMIN',
      roles: ['SUPER_ADMIN'],
      permissions: [
        'IAM_ACCESS',
        'COMPANY_ACCESS',
        'VENDOR_ACCESS',
        'CATALOG_ACCESS',
        'PRODUCT_ACCESS',
        'INVENTORY_ACCESS',
        'CART_ACCESS',
        'QUOTATION_ACCESS',
        'ORDER_ACCESS',
        'INVOICE_ACCESS',
        'PAYMENT_ACCESS',
        'SHIPMENT_ACCESS',
        'WORKFLOW_ACCESS'
      ],
      expiresAt: '2099-12-31T23:59:59.000Z',
      description: 'Full administrative access across the platform.'
    },
    {
      roleKey: 'ADMIN_STAFF',
      token: 'dev-admin-staff-session',
      userId: 2,
      userCode: 'ADMIN_STAFF',
      displayName: 'Admin Staff',
      email: 'tanvir@krishisheba.local',
      roleLabel: 'Admin Staff',
      userType: 'ADMIN_STAFF',
      roles: ['ADMIN_STAFF'],
      permissions: [
        'IAM_ACCESS',
        'COMPANY_ACCESS',
        'VENDOR_ACCESS',
        'CATALOG_ACCESS',
        'PRODUCT_ACCESS',
        'INVENTORY_ACCESS',
        'CART_ACCESS',
        'QUOTATION_ACCESS',
        'ORDER_ACCESS',
        'INVOICE_ACCESS',
        'PAYMENT_ACCESS',
        'SHIPMENT_ACCESS',
        'WORKFLOW_ACCESS'
      ],
      expiresAt: '2099-12-31T23:59:59.000Z',
      description: 'Operational admin access with access-control visibility.'
    },
    {
      roleKey: 'VENDOR_ORGANIZATION',
      token: 'dev-vendor-session',
      userId: 3,
      userCode: 'VENDOR_ORG',
      displayName: 'Vendor Organization',
      email: 'rafiqul@delta-input.local',
      roleLabel: 'Vendor Organization',
      userType: 'VENDOR_ORGANIZATION',
      roles: ['VENDOR_ORGANIZATION'],
      permissions: [
        'CATALOG_ACCESS',
        'PRODUCT_ACCESS',
        'QUOTATION_ACCESS',
        'ORDER_ACCESS',
        'SHIPMENT_ACCESS',
        'WORKFLOW_ACCESS'
      ],
      expiresAt: '2099-12-31T23:59:59.000Z',
      description: 'Vendor-side access for catalog, products, and fulfillment flow.'
    },
    {
      roleKey: 'BUYER_COMPANY_STAFF',
      token: 'dev-buyer-session',
      userId: 4,
      userCode: 'BUYER_STAFF',
      displayName: 'Buyer Company Staff',
      email: 'nabila@greenfield.local',
      roleLabel: 'Buyer Company Staff',
      userType: 'BUYER_COMPANY_STAFF',
      roles: ['BUYER_COMPANY_STAFF'],
      permissions: [
        'COMPANY_ACCESS',
        'CATALOG_ACCESS',
        'CART_ACCESS',
        'QUOTATION_ACCESS',
        'ORDER_ACCESS',
        'INVOICE_ACCESS',
        'PAYMENT_ACCESS',
        'WORKFLOW_ACCESS'
      ],
      expiresAt: '2099-12-31T23:59:59.000Z',
      description: 'Buyer-side access for carts, quotations, orders, and payments.'
    }
  ];

  getSession(): SessionSnapshot {
    return {
      token: localStorage.getItem(this.tokenKey),
      displayName: localStorage.getItem(this.displayNameKey) || 'Admin User',
      roleLabel: localStorage.getItem(this.roleLabelKey) || 'Platform Operator',
      email: localStorage.getItem(this.emailKey) || '',
      userId: Number(localStorage.getItem(this.userIdKey)) || null,
      userCode: localStorage.getItem(this.userCodeKey) || '',
      userType: localStorage.getItem(this.userTypeKey) || '',
      roles: this.readRoles(),
      permissions: this.readPermissions(),
      expiresAt: localStorage.getItem(this.expiresAtKey)
    };
  }

  getLoginProfiles(): Array<{ roleKey: string; displayName: string; roleLabel: string; email: string; description: string }> {
    return this.loginProfiles.map(({ roleKey, displayName, roleLabel, email, description }) => ({
      roleKey,
      displayName,
      roleLabel,
      email,
      description
    }));
  }

  login(payload: LoginRequest): Observable<SessionSnapshot> {
    const profile = this.loginProfiles.find((item) => item.roleKey === payload.roleKey) ?? this.loginProfiles[0];
    this.saveSession(profile);
    return of(this.getSession());
  }

  bootstrapStartupSession(): void {
    if (this.hasSession()) {
      return;
    }

    if (this.isManualLoginModeEnabled()) {
      return;
    }

    this.saveSession(this.loginProfiles[0]);
  }

  hasSession(): boolean {
    return !!this.getSession().token;
  }

  // hasAnyPermission(permissionCodes?: string[]): boolean {
  //   if (!permissionCodes || permissionCodes.length === 0) {
  //     return true;
  //   }

  //   const permissions = this.readPermissions();
  //   return permissionCodes.some((permission) => permissions.includes(permission));
  // }

  hasAnyPermission(permissionCodes?: string[]): boolean {
  const session = this.getSession();

  // Super Admin can access everything
  if (session.roles.includes('SUPER_ADMIN')) {
    return true;
  }

  if (!permissionCodes || permissionCodes.length === 0) {
    return true;
  }

  const permissions = this.readPermissions();
  return permissionCodes.some(permission =>
    permissions.includes(permission)
  );
}

  // hasAnyRole(roleCodes?: string[]): boolean {
  //   if (!roleCodes || roleCodes.length === 0) {
  //     return true;
  //   }

  //   const roles = this.getSession().roles;
  //   return roleCodes.some((role) => roles.includes(role));
  // }

  hasAnyRole(roleCodes?: string[]): boolean {
  const session = this.getSession();

  // Super Admin bypass
  if (session.roles.includes('SUPER_ADMIN')) {
    return true;
  }

  if (!roleCodes || roleCodes.length === 0) {
    return true;
  }

  return roleCodes.some(role =>
    session.roles.includes(role)
  );
}

  getUserType(): string {
    return this.getSession().userType;
  }

  getDisplayName(): string {
    return this.getSession().displayName;
  }

  getRoleLabel(): string {
    return this.getSession().roleLabel;
  }

  clearSession(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.displayNameKey);
    localStorage.removeItem(this.roleLabelKey);
    localStorage.removeItem(this.emailKey);
    localStorage.removeItem(this.userIdKey);
    localStorage.removeItem(this.userCodeKey);
    localStorage.removeItem(this.userTypeKey);
    localStorage.removeItem(this.rolesKey);
    localStorage.removeItem(this.permissionsKey);
    localStorage.removeItem(this.expiresAtKey);
  }

  enableManualLoginMode(): void {
    sessionStorage.setItem(this.manualLoginModeKey, 'true');
  }

  isManualLoginModeEnabled(): boolean {
    return sessionStorage.getItem(this.manualLoginModeKey) === 'true';
  }

  logout(): void {
    this.clearSession();
    this.enableManualLoginMode();
  }

  private saveSession(response: LoginProfile): void {
    localStorage.setItem(this.tokenKey, response.token);
    localStorage.setItem(this.displayNameKey, response.displayName);
    localStorage.setItem(this.roleLabelKey, response.roleLabel);
    localStorage.setItem(this.emailKey, response.email);
    localStorage.setItem(this.userIdKey, String(response.userId));
    localStorage.setItem(this.userCodeKey, response.userCode);
    localStorage.setItem(this.userTypeKey, response.userType);
    localStorage.setItem(this.rolesKey, JSON.stringify(response.roles || []));
    localStorage.setItem(this.permissionsKey, JSON.stringify(response.permissions || []));
    localStorage.setItem(this.expiresAtKey, response.expiresAt);
  }

  private readRoles(): string[] {
    const value = localStorage.getItem(this.rolesKey);
    if (!value) {
      return [];
    }
    try {
      return JSON.parse(value) as string[];
    } catch {
      return [];
    }
  }

  private readPermissions(): string[] {
    const value = localStorage.getItem(this.permissionsKey);
    if (!value) {
      return [];
    }
    try {
      return JSON.parse(value) as string[];
    } catch {
      return [];
    }
  }
}
