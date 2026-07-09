import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { SweetAlertService } from '../../../../core/services/sweet-alert.service';
import { UserRecord } from '../../user.model';
import { UserService } from '../../user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {
  user: UserRecord = this.createDefaultUser();
  isEditMode = false;
  errorMessage = '';
  private userId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private alertService: SweetAlertService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.isEditMode = true;
      this.userId = id;
      this.userService.getUserById(id).subscribe({
        next: (user) => {
          this.user = { ...user };
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = this.resolveErrorMessage(error, 'Unable to load user.');
        }
      });
    }
  }

  save(): void {
    this.errorMessage = '';
    const request$ = this.isEditMode && this.userId
      ? this.userService.updateUser(this.userId, this.user)
      : this.userService.createUser(this.user);

    request$.subscribe({
      next: () => {
        const message = this.isEditMode ? 'User updated successfully.' : 'User created successfully.';
        this.alertService.success(message).then(() => this.router.navigate(['/admin/users/list']));
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.resolveErrorMessage(error, 'Unable to save user.');
        this.alertService.error(this.errorMessage);
      }
    });
  }

  reset(): void {
    this.errorMessage = '';
    if (this.isEditMode && this.userId) {
      this.userService.getUserById(this.userId).subscribe({
        next: (user) => {
          this.user = { ...user };
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = this.resolveErrorMessage(error, 'Unable to reload user.');
        }
      });
      return;
    }

    this.user = this.createDefaultUser();
  }

  cancel(): void {
    this.router.navigate(['/admin/users/list']);
  }

  private createDefaultUser(): UserRecord {
    return {
      userCode: 'USR-00001',
      fullName: 'New Platform User',
      email: 'user@krishisheba.com',
      phone: '+8801700000000',
      userType: 'PLATFORM',
      status: 'ACTIVE'
    };
  }

  private resolveErrorMessage(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message || fallback;
  }
}
