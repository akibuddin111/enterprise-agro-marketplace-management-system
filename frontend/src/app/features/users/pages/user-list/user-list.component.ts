import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import { RoleRow, AccessControlService } from '../../../access-control/access-control.service';
import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { UserRecord } from '../../user.model';
import { UserRoleRow, UserService } from '../../user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: UserRecord[] = [];
  roles: RoleRow[] = [];
  userRoles: UserRoleRow[] = [];
  selectedRoleIds: Record<number, number | null> = {};
  searchTerm = '';
  selectedUserType = 'ALL';
  selectedStatus = 'ALL';
  loading = false;
  assigningUserId: number | null = null;
  removingRoleId: number | null = null;
  openStatusDropdownId?: number;
  errorMessage = '';
  actionErrorMessage = '';

  constructor(
    private userService: UserService,
    private accessControlService: AccessControlService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  assignRole(userId: number): void {
    this.actionErrorMessage = '';
    const roleId = this.selectedRoleIds[userId];

    if (!roleId) {
      return;
    }

    this.assigningUserId = userId;
    this.userService.assignUserRole(userId, roleId).subscribe({
      next: () => {
        this.selectedRoleIds[userId] = null;
        this.assigningUserId = null;
        this.loadUserRoles();
      },
      error: (error: HttpErrorResponse) => {
        this.assigningUserId = null;
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to assign role.');
      }
    });
  }

  removeUserRole(userRoleId: number): void {
    this.actionErrorMessage = '';
    this.removingRoleId = userRoleId;
    this.userService.removeUserRole(userRoleId).subscribe({
      next: () => {
        this.removingRoleId = null;
        this.loadUserRoles();
      },
      error: (error: HttpErrorResponse) => {
        this.removingRoleId = null;
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to remove user role.');
      }
    });
  }

  toggleStatusDropdown(userId?: number): void {
    if (!userId) return;

    this.openStatusDropdownId = this.openStatusDropdownId === userId ? undefined : userId;
  }

  changeUserStatus(user: UserRecord, status: UserRecord['status']): void {
    if (!user.id || user.status === status) return;

    this.openStatusDropdownId = undefined;
    this.actionErrorMessage = '';

    this.userService.updateUser(user.id, { ...user, status }).subscribe({
      next: () => this.loadData(),
      error: (error: HttpErrorResponse) => {
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to update user status.');
      }
    });
  }

  deleteUser(user: UserRecord): void {
    if (!user.id) return;

    this.alertService.confirmDelete(`Are you sure you want to delete user "${user.fullName}"?`).then((result) => {
      if (!result.isConfirmed || !user.id) return;

      this.actionErrorMessage = '';
      this.userService.deleteUser(user.id).subscribe({
        next: () => this.loadData(),
        error: (error: HttpErrorResponse) => {
          this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to delete user.');
        }
      });
    });
  }

  get filteredUsers(): UserRecord[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.users.filter((user) => {
      const matchesSearch = !search || [
        user.fullName,
        user.email,
        user.userCode,
        user.phone
      ].some((value) => (value || '').toLowerCase().includes(search));
      const matchesType = this.selectedUserType === 'ALL' || user.userType === this.selectedUserType;
      const matchesStatus = this.selectedStatus === 'ALL' || user.status === this.selectedStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }

  get activeUserCount(): number {
    return this.users.filter((user) => user.status === 'ACTIVE').length;
  }

  get activeUserPercentage(): number {
    return this.users.length ? Math.round((this.activeUserCount / this.users.length) * 100) : 0;
  }

  get externalUserCount(): number {
    return this.users.filter((user) => user.userType === 'VENDOR' || user.userType === 'BUYER_COMPANY').length;
  }

  get usersWithoutRolesCount(): number {
    const assignedUserIds = new Set(this.userRoles.map((assignment) => assignment.userId));
    return this.users.filter((user) => !!user.id && !assignedUserIds.has(user.id)).length;
  }

  get hasActiveFilters(): boolean {
    return !!this.searchTerm.trim() || this.selectedUserType !== 'ALL' || this.selectedStatus !== 'ALL';
  }

  refreshData(): void {
    this.loadData();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedUserType = 'ALL';
    this.selectedStatus = 'ALL';
  }

  getInitials(fullName: string): string {
    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('') || 'U';
  }

  getUserTypeClass(userType: UserRecord['userType']): string {
    if (userType === 'BUYER_COMPANY') {
      return 'buyer';
    }
    return userType.toLowerCase();
  }

  getUserTypeLabel(userType: UserRecord['userType']): string {
    const labels: Record<UserRecord['userType'], string> = {
      PLATFORM: 'Platform',
      VENDOR: 'Vendor',
      BUYER_COMPANY: 'Buyer company'
    };
    return labels[userType];
  }

  getUserTypeIcon(userType: UserRecord['userType']): string {
    const icons: Record<UserRecord['userType'], string> = {
      PLATFORM: 'bi-person-badge',
      VENDOR: 'bi-shop',
      BUYER_COMPANY: 'bi-buildings'
    };
    return icons[userType];
  }

  getStatusLabel(status: UserRecord['status']): string {
    return status.charAt(0) + status.slice(1).toLowerCase();
  }

  trackByUserId(index: number, user: UserRecord): number {
    return user.id || index;
  }

  getAssignments(userId?: number): UserRoleRow[] {
    return this.userRoles.filter((assignment) => assignment.userId === userId);
  }

  getAvailableRoles(userId?: number): RoleRow[] {
    const assignedRoleIds = new Set(this.getAssignments(userId).map((assignment) => assignment.roleId));
    return this.roles.filter((role) => role.id && !assignedRoleIds.has(role.id));
  }

  private loadData(): void {
    this.errorMessage = '';
    this.loading = true;
    forkJoin({
      users: this.userService.getUsers(),
      roles: this.accessControlService.getRoles(),
      userRoles: this.userService.getUserRoles()
    }).subscribe({
      next: ({ users, roles, userRoles }) => {
        this.users = users;
        this.roles = roles;
        this.userRoles = userRoles;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage = this.resolveErrorMessage(error, 'Unable to load users.');
      }
    });
  }

  private loadUserRoles(): void {
    this.userService.getUserRoles().subscribe({
      next: (userRoles) => {
        this.userRoles = userRoles;
      },
      error: (error: HttpErrorResponse) => {
        this.actionErrorMessage = this.resolveErrorMessage(error, 'Unable to refresh user roles.');
      }
    });
  }

  private resolveErrorMessage(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || fallback;
  }
}
