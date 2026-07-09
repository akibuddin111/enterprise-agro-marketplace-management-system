import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  constructor(private router: Router) {}

  navigateToHome(): void {
    this.router.navigate(['/']);
  }

  navigateToAbout(): void {
    this.router.navigate(['/about']);
  }

  navigateToRegister(): void {
    this.router.navigate(['/auth/register']);
  }

  submitForm(): void {
    // Static form submission - would connect to backend in production
    alert('Thank you for your message! We will get back to you soon.');
  }
}