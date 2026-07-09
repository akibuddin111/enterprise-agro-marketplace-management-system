import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  constructor(private router: Router) {}

  navigateToHome(): void {
    this.router.navigate(['/']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
  }

  navigateToRegister(): void {
    this.router.navigate(['/auth/register']);
  }
}