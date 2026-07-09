import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { AccessControlService, PermissionCatalogRow } from '../../access-control.service';

@Component({
  selector: 'app-permission-form',
  templateUrl: './permission-form.component.html',
  styleUrls: ['./permission-form.component.css']
})
export class PermissionFormComponent implements OnInit {
  permission: PermissionCatalogRow = this.createDefaultPermission();
  isEditMode = false;
  errorMessage = '';
  private permissionId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private accessControlService: AccessControlService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.permissionId = id;
      this.accessControlService.getPermissionById(id).subscribe({
        next: (permission) => {
          this.permission = { ...permission };
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = this.resolveErrorMessage(error, 'Unable to load permission.');
        }
      });
    }
  }

  save(): void {
    this.errorMessage = '';
    const request$ = this.isEditMode && this.permissionId
      ? this.accessControlService.updatePermission(this.permissionId, this.permission)
      : this.accessControlService.createPermission(this.permission);

    request$.subscribe({
      next: () => this.router.navigate(['/admin/access-control/permissions/list']),
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.resolveErrorMessage(error, 'Unable to save permission.');
      }
    });
  }

  reset(): void {
    this.errorMessage = '';
    if (this.isEditMode && this.permissionId) {
      this.accessControlService.getPermissionById(this.permissionId).subscribe({
        next: (permission) => {
          this.permission = { ...permission };
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = this.resolveErrorMessage(error, 'Unable to reload permission.');
        }
      });
      return;
    }

    this.permission = this.createDefaultPermission();
  }

  cancel(): void {
    this.router.navigate(['/admin/access-control/permissions/list']);
  }

  private createDefaultPermission(): PermissionCatalogRow {
    return {
      id: 0,
      code: 'ORDERS_APPROVE',
      name: 'Approve Orders',
      moduleName: 'Orders',
      description: 'Allows authorized users to review and approve marketplace orders.',
      status: 'ACTIVE'
    };
  }

  private resolveErrorMessage(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || fallback;
  }
}
