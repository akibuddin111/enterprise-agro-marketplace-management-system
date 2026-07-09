import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { AccessControlService, RoleRow } from '../../access-control.service';

@Component({
  selector: 'app-role-form',
  templateUrl: './role-form.component.html',
  styleUrls: ['./role-form.component.css']
})
export class RoleFormComponent implements OnInit {
  role: RoleRow = this.createDefaultRole();
  isEditMode = false;
  errorMessage = '';
  private roleId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private accessControlService: AccessControlService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.roleId = id;
      this.accessControlService.getRoleById(id).subscribe({
        next: (role) => {
          this.role = { ...role };
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = this.resolveErrorMessage(error, 'Unable to load role.');
        }
      });
    }
  }

  save(): void {
    this.errorMessage = '';
    const request$ = this.isEditMode && this.roleId
      ? this.accessControlService.updateRole(this.roleId, this.role)
      : this.accessControlService.createRole(this.role);

    request$.subscribe({
      next: () => this.router.navigate(['/admin/access-control/roles/list']),
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.resolveErrorMessage(error, 'Unable to save role.');
      }
    });
  }

  reset(): void {
    this.errorMessage = '';
    if (this.isEditMode && this.roleId) {
      this.accessControlService.getRoleById(this.roleId).subscribe({
        next: (role) => {
          this.role = { ...role };
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = this.resolveErrorMessage(error, 'Unable to reload role.');
        }
      });
      return;
    }

    this.role = this.createDefaultRole();
  }

  cancel(): void {
    this.router.navigate(['/admin/access-control/roles/list']);
  }

  private createDefaultRole(): RoleRow {
    return {
      code: 'PROCUREMENT_MANAGER',
      name: 'Procurement Manager',
      description: 'Manages buyer procurement workflows and purchasing operations.',
      systemRole: false,
      status: 'ACTIVE'
    };
  }

  private resolveErrorMessage(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || fallback;
  }
}
