import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthShellService } from '../../../../core/services/auth-shell.service';
import { RoleRedirectService } from '../../../../core/services/role-redirect.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginProfiles = this.authShellService.getLoginProfiles();
  selectedRoleKey = this.loginProfiles[0]?.roleKey || 'SUPER_ADMIN';
  errorMessage = '';

  constructor(
    private authShellService: AuthShellService,
    private roleRedirectService: RoleRedirectService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.authShellService.hasSession()) {
      // Redirect to appropriate dashboard based on role
      const userType = this.authShellService.getUserType();
      this.roleRedirectService.redirectBasedOnRole(userType);
    }
  }

  get selectedProfile() {
    return this.loginProfiles.find((profile) => profile.roleKey === this.selectedRoleKey) || this.loginProfiles[0];
  }

  signIn(): void {
    this.errorMessage = '';
    this.authShellService.enableManualLoginMode();
    this.authShellService.login({ roleKey: this.selectedRoleKey }).subscribe({
      next: () => {
        // Redirect based on user role after successful login
        const userType = this.authShellService.getUserType();
        this.roleRedirectService.redirectBasedOnRole(userType);
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.error?.message || 'Unable to sign in.';
      }
    });
  }

  resetForm(): void {
    this.selectedRoleKey = this.loginProfiles[0]?.roleKey || 'SUPER_ADMIN';
    this.errorMessage = '';
  }
}
