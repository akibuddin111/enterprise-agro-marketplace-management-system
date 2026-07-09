import { Component } from '@angular/core';

import { AuthShellService } from '../../core/services/auth-shell.service';

@Component({
  selector: 'app-dashboard-router',
  templateUrl: './dashboard-router.component.html',
  styleUrls: ['./dashboard-router.component.css']
})
export class DashboardRouterComponent {
  constructor(public authShellService: AuthShellService) {}
}