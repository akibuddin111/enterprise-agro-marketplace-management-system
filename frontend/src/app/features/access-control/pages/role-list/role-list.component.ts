import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import { UserRoleRow, UserService } from '../../../users/user.service';
import { AccessControlService, RoleRow } from '../../access-control.service';
import { RolePermissionRow } from '../../access-control.service';

@Component({
  selector: 'app-role-list',
  templateUrl: './role-list.component.html',
  styleUrls: ['../../../../shared/styles/enterprise-list.css', './role-list.component.css']
})
export class RoleListComponent implements OnInit {
  roles: RoleRow[] = [];
  rolePermissions: RolePermissionRow[] = [];
  userRoles: UserRoleRow[] = [];
  searchTerm = '';
  selectedStatus = 'ALL';
  selectedRoleType = 'ALL';
  loading = false;
  deletingRoleId: number | null = null;
  errorMessage = '';
  deleteErrorMessage = '';

  constructor(
    private accessControlService: AccessControlService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  deleteRole(role: RoleRow): void {
    this.deleteErrorMessage = '';
    if (!role.id || !this.canDeleteRole(role)) {
      return;
    }

    this.deletingRoleId = role.id;
    this.accessControlService.deleteRole(role.id).subscribe({
      next: () => {
        this.deletingRoleId = null;
        this.loadData();
      },
      error: (error: HttpErrorResponse) => {
        this.deletingRoleId = null;
        this.deleteErrorMessage = this.resolveErrorMessage(error, 'Unable to delete role.');
      }
    });
  }

  get filteredRoles(): RoleRow[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.roles.filter((role) => {
      const matchesSearch = !search || [role.code, role.name, role.description]
        .some((value) => (value || '').toLowerCase().includes(search));
      const matchesStatus = this.selectedStatus === 'ALL' || role.status === this.selectedStatus;
      const matchesType = this.selectedRoleType === 'ALL'
        || (this.selectedRoleType === 'SYSTEM' && !!role.systemRole)
        || (this.selectedRoleType === 'CUSTOM' && !role.systemRole);

      return matchesSearch && matchesStatus && matchesType;
    });
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm.trim() || this.selectedStatus !== 'ALL' || this.selectedRoleType !== 'ALL';
  }

  refreshData(): void {
    this.loadData();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedStatus = 'ALL';
    this.selectedRoleType = 'ALL';
  }

  getUserAssignmentCount(roleId?: number): number {
    return this.userRoles.filter((assignment) => assignment.roleId === roleId).length;
  }

  getPermissionCount(roleId?: number): number {
    return this.rolePermissions.filter((assignment) => assignment.roleId === roleId).length;
  }

  formatStatus(status: string): string {
    return status.replace(/_/g, ' ');
  }

  trackByRoleId(index: number, role: RoleRow): number {
    return role.id || index;
  }

  canDeleteRole(role: RoleRow): boolean {
    return !role.systemRole && !this.hasAssignments(role.id);
  }

  getDeleteHint(role: RoleRow): string {
    if (role.systemRole) {
      return 'System roles cannot be deleted.';
    }

    if (this.hasAssignments(role.id)) {
      return 'Remove user-role and permission-role assignments before deleting.';
    }

    return 'Delete role';
  }

  private hasAssignments(roleId?: number): boolean {
    return this.rolePermissions.some((assignment) => assignment.roleId === roleId)
      || this.userRoles.some((assignment) => assignment.roleId === roleId);
  }

  private loadData(): void {
    this.errorMessage = '';
    this.loading = true;
    forkJoin({
      roles: this.accessControlService.getRoles(),
      rolePermissions: this.accessControlService.getRolePermissions(),
      userRoles: this.userService.getUserRoles()
    }).subscribe({
      next: ({ roles, rolePermissions, userRoles }) => {
        this.roles = roles;
        this.rolePermissions = rolePermissions;
        this.userRoles = userRoles;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = this.resolveErrorMessage(error, 'Unable to load roles.');
      }
    });
  }

  private resolveErrorMessage(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || fallback;
  }
}
