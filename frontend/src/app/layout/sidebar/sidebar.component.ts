import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import {
  SIDEBAR_MENU,
  SidebarMenuItem
} from './sidebar-menu.config';
import { SUPPLIER_SIDEBAR_MENU } from './supplier-sidebar.config';
import { BUYER_SIDEBAR_MENU } from './buyer-sidebar.config';
import { ADMIN_SIDEBAR_MENU } from './admin-sidebar.config';
import { AuthShellService } from '../../core/services/auth-shell.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  @Input() collapsed = false;
  @Input() mobileOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  openMenus: { [key: string]: boolean } = {
    identityAccess: true,
    companies: false
  };

  constructor(private authShellService: AuthShellService) {}

  ngOnInit(): void {
    // Initialize menu based on user role
    this.initializeMenuState();
  }

  get menuSections() {
    const userType = this.authShellService.getUserType();

    switch (userType) {
      case 'VENDOR_ORGANIZATION':
        return SUPPLIER_SIDEBAR_MENU;
      case 'BUYER_COMPANY_STAFF':
        return BUYER_SIDEBAR_MENU;
      case 'SUPER_ADMIN':
      case 'ADMIN_STAFF':
        return ADMIN_SIDEBAR_MENU;
      default:
        return SIDEBAR_MENU; // Fallback to default menu
    }
  }

  getUserRoleLabel(): string {
    return this.authShellService.getRoleLabel();
  }

  getUserDisplayName(): string {
    return this.authShellService.getDisplayName();
  }

  toggleMenu(menuId: string): void {
    if (!this.collapsed) {
      this.openMenus[menuId] = !this.openMenus[menuId];
    }
  }

  isMenuOpen(menuId: string): boolean {
    return !!this.openMenus[menuId];
  }

  hasChildren(item: SidebarMenuItem): boolean {
    return !!item.children && item.children.length > 0;
  }

  closeSidebarOnMobile(): void {
    this.closeSidebar.emit();
  }

  private initializeMenuState(): void {
    // Set default open menus based on role
    const userType = this.authShellService.getUserType();

    this.openMenus = {};

    switch (userType) {
      case 'VENDOR_ORGANIZATION':
        this.openMenus = {
          catalog: true,
          orders: false
        };
        break;
      case 'BUYER_COMPANY_STAFF':
        this.openMenus = {
          browse: true,
          cart: false
        };
        break;
      case 'SUPER_ADMIN':
      case 'ADMIN_STAFF':
        this.openMenus = {
          identityAccess: true,
          companies: false
        };
        break;
      default:
        this.openMenus = {
          dashboard: false
        };
    }
  }
}
