import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import {
  AccessControlService,
  PermissionCatalogRow,
  RolePermissionRow,
  RoleRow
} from '../../access-control.service';

@Component({
  selector: 'app-permission-matrix',
  templateUrl: './permission-matrix.component.html',
  styleUrls: ['./permission-matrix.component.css']
})
export class PermissionMatrixComponent implements OnInit {
  permissions: PermissionCatalogRow[] = [];
  roles: RoleRow[] = [];
  rolePermissions: RolePermissionRow[] = [];
  selectedRoleIds: Record<number, number | null> = {};
  searchTerm = '';
  selectedModule = 'ALL';
  selectedStatus = 'ALL';
  loading = false;
  assigningPermissionId: number | null = null;
  removingAssignmentId: number | null = null;
  deletingPermissionId: number | null = null;
  errorMessage = '';
  actionErrorMessage = '';

  constructor(private accessControlService: AccessControlService) {}

  ngOnInit(): void {
    this.loadData();
  }

  assignRole(permissionId: number): void {
    this.actionErrorMessage = '';
    const roleId = this.selectedRoleIds[permissionId];

    if (!roleId) {
      return;
    }

    this.assigningPermissionId = permissionId;
    this.accessControlService.assignRolePermission(roleId, permissionId).subscribe({
      next: () => {
        this.selectedRoleIds[permissionId] = null;
        this.assigningPermissionId = null;
        this.loadRolePermissions();
      },
      error: (error: HttpErrorResponse) => {
        this.assigningPermissionId = null;
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to assign role.');
      }
    });
  }

  removeRolePermission(assignmentId: number): void {
    this.actionErrorMessage = '';
    this.removingAssignmentId = assignmentId;
    this.accessControlService.removeRolePermission(assignmentId).subscribe({
      next: () => {
        this.removingAssignmentId = null;
        this.loadRolePermissions();
      },
      error: (error: HttpErrorResponse) => {
        this.removingAssignmentId = null;
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to remove role assignment.');
      }
    });
  }

  deletePermission(permission: PermissionCatalogRow): void {
    this.actionErrorMessage = '';
    if (!this.canDeletePermission(permission.id)) {
      return;
    }

    this.deletingPermissionId = permission.id;
    this.accessControlService.deletePermission(permission.id).subscribe({
      next: () => {
        this.deletingPermissionId = null;
        this.loadData();
      },
      error: (error: HttpErrorResponse) => {
        this.deletingPermissionId = null;
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to delete permission.');
      }
    });
  }

  get filteredPermissions(): PermissionCatalogRow[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.permissions.filter((permission) => {
      const matchesSearch = !search || [
        permission.code,
        permission.name,
        permission.moduleName,
        permission.description
      ].some((value) => (value || '').toLowerCase().includes(search));
      const matchesModule = this.selectedModule === 'ALL' || permission.moduleName === this.selectedModule;
      const matchesStatus = this.selectedStatus === 'ALL' || permission.status === this.selectedStatus;

      return matchesSearch && matchesModule && matchesStatus;
    });
  }

  get moduleNames(): string[] {
    return Array.from(new Set(this.permissions.map((permission) => permission.moduleName))).sort();
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm.trim() || this.selectedModule !== 'ALL' || this.selectedStatus !== 'ALL';
  }

  refreshData(): void {
    this.loadData();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedModule = 'ALL';
    this.selectedStatus = 'ALL';
  }

  getModuleClass(moduleName: string): string {
    const normalized = moduleName.toLowerCase();
    if (normalized.includes('user') || normalized.includes('role') || normalized.includes('access')) {
      return 'users';
    }
    if (normalized.includes('order') || normalized.includes('shipment')) {
      return 'orders';
    }
    if (normalized.includes('product') || normalized.includes('catalog') || normalized.includes('inventory')) {
      return 'products';
    }
    if (normalized.includes('payment') || normalized.includes('invoice') || normalized.includes('finance')) {
      return 'finance';
    }
    return 'system';
  }

  getModuleIcon(moduleName: string): string {
    const moduleClass = this.getModuleClass(moduleName);
    const icons: Record<string, string> = {
      users: 'bi-people-fill',
      orders: 'bi-bag-check-fill',
      products: 'bi-box-seam-fill',
      finance: 'bi-wallet-fill',
      system: 'bi-gear-fill'
    };
    return icons[moduleClass];
  }

  getStatusLabel(status: string): string {
    return status.charAt(0) + status.slice(1).toLowerCase();
  }

  trackByPermissionId(index: number, permission: PermissionCatalogRow): number {
    return permission.id || index;
  }

  getAssignments(permissionId: number): RolePermissionRow[] {
    return this.rolePermissions.filter((assignment) => assignment.permissionId === permissionId);
  }

  getAvailableRoles(permissionId: number): RoleRow[] {
    const assignedRoleIds = new Set(this.getAssignments(permissionId).map((assignment) => assignment.roleId));
    return this.roles.filter((role) => role.id && !assignedRoleIds.has(role.id));
  }

  canDeletePermission(permissionId: number): boolean {
    return this.getAssignments(permissionId).length === 0;
  }

  getDeleteHint(permissionId: number): string {
    return this.canDeletePermission(permissionId)
      ? 'Delete permission'
      : 'Remove role assignments before deleting this permission.';
  }

  private loadData(): void {
    this.errorMessage = '';
    this.loading = true;
    forkJoin({
      permissions: this.accessControlService.getPermissions(),
      roles: this.accessControlService.getRoles(),
      rolePermissions: this.accessControlService.getRolePermissions()
    }).subscribe({
      next: ({ permissions, roles, rolePermissions }) => {
        this.permissions = permissions;
        this.roles = roles;
        this.rolePermissions = rolePermissions;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = this.resolveErrorMessage(error, 'Unable to load permissions.');
      }
    });
  }

  private loadRolePermissions(): void {
    this.accessControlService.getRolePermissions().subscribe({
      next: (rolePermissions) => {
        this.rolePermissions = rolePermissions;
      },
      error: (error: HttpErrorResponse) => {
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to refresh permission assignments.');
      }
    });
  }

  private resolveErrorMessage(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || fallback;
  }
}
