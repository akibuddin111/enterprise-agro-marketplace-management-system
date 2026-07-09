import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthShellService } from '../../core/services/auth-shell.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  @Output() menuToggle = new EventEmitter<void>();
  @Output() mobileMenuToggle = new EventEmitter<void>();

  session = this.authShellService.getSession();

  notificationOpen = false;
  profileOpen = false;

  constructor(
    private authShellService: AuthShellService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Refresh session data when component initializes
    this.session = this.authShellService.getSession();
  }

  toggleNotifications(): void {
    this.notificationOpen = !this.notificationOpen;
    if (this.notificationOpen) {
      this.profileOpen = false;
    }
  }

  toggleProfile(): void {
    this.profileOpen = !this.profileOpen;
    if (this.profileOpen) {
      this.notificationOpen = false;
    }
  }

  closeAllDropdowns(): void {
    this.notificationOpen = false;
    this.profileOpen = false;
  }

  signOut(): void {
    this.closeAllDropdowns();
    this.authShellService.logout();
    this.router.navigate(['/']);
  }
}
