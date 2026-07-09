import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  constructor(private router: Router) {}

  navigateToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }

  submitRegistration(): void {
    // Static registration - would connect to backend in production
    alert('Registration is currently disabled for demo purposes. Please use the login page with pre-configured profiles.');
    this.navigateToLogin();
  }
}