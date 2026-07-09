import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { PublicGuard } from './core/guards/public.guard';

const routes: Routes = [
  // Public Routes (No authentication required)
  {
    path: '',
    canActivate: [PublicGuard],
    loadChildren: () =>
      import('./features/public/public.module').then((m) => m.PublicModule)
  },
  {
    path: 'public',
    loadChildren: () =>
      import('./features/public/public.module').then((m) => m.PublicModule)
  },
  {
    path: 'auth',
    canActivate: [PublicGuard],
    loadChildren: () =>
      import('./features/auth/auth.module').then((m) => m.AuthModule)
  },
  // Public product browsing (no authentication required)
  {
    path: 'products',
    loadChildren: () =>
      import('./features/products/products.module').then((m) => m.ProductsModule)
  },

  // Supplier Routes (VENDOR_ORGANIZATION only)
  {
    path: 'supplier',
    canActivate: [AuthGuard, RoleGuard],
    data: { allowedRoles: ['VENDOR_ORGANIZATION'] },
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      // Supplier-specific routes would go here
      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/products.module').then((m) => m.ProductsModule)
      },
      {
        path: 'quotations',
        loadChildren: () =>
          import('./features/quotations/quotations.module').then((m) => m.QuotationsModule)
      },
      {
        path: 'orders',
        loadChildren: () =>
          import('./features/orders/orders.module').then((m) => m.OrdersModule)
      },
      {
        path: 'shipments',
        loadChildren: () =>
          import('./features/shipments/shipments.module').then((m) => m.ShipmentsModule)
      },
      {
        path: 'inventory',
        loadChildren: () =>
          import('./features/inventory-levels/inventory-levels.module').then((m) => m.InventoryLevelsModule)
      },
      {
        path: 'product-variants',
        loadChildren: () =>
          import('./features/product-variants/product-variants.module').then((m) => m.ProductVariantsModule)
      }
    ]
  },

  // Buyer Routes (BUYER_COMPANY_STAFF only)
  {
    path: 'buyer',
    canActivate: [AuthGuard, RoleGuard],
    data: { allowedRoles: ['BUYER_COMPANY_STAFF'] },
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      // Buyer-specific routes
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/products.module').then((m) => m.ProductsModule)
      },
      {
        path: 'suppliers',
        loadChildren: () =>
          import('./features/companies/companies.module').then((m) => m.CompaniesModule)
      },
      {
        path: 'categories',
        loadChildren: () =>
          import('./features/categories/categories.module').then((m) => m.CategoriesModule)
      },
      {
        path: 'carts',
        loadChildren: () =>
          import('./features/carts/carts.module').then((m) => m.CartsModule)
      },
      {
        path: 'saved',
        loadChildren: () =>
          import('./features/carts/carts.module').then((m) => m.CartsModule)
      },
      {
        path: 'quotations',
        loadChildren: () =>
          import('./features/quotations/quotations.module').then((m) => m.QuotationsModule)
      },
      {
        path: 'orders',
        loadChildren: () =>
          import('./features/orders/orders.module').then((m) => m.OrdersModule)
      },
      {
        path: 'invoices',
        loadChildren: () =>
          import('./features/invoices/invoices.module').then((m) => m.InvoicesModule)
      },
      {
        path: 'payments',
        loadChildren: () =>
          import('./features/payments/payments.module').then((m) => m.PaymentsModule)
      },
      {
        path: 'company',
        loadChildren: () =>
          import('./features/buyers/buyers.module').then((m) => m.BuyersModule)
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./features/buyers/buyers.module').then((m) => m.BuyersModule)
      },
      {
        path: 'help',
        loadChildren: () =>
          import('./features/buyers/buyers.module').then((m) => m.BuyersModule)
      }
    ]
  },

  // Admin Routes (SUPER_ADMIN, ADMIN_STAFF only)
  {
    path: 'admin',
    canActivate: [AuthGuard, RoleGuard],
    data: { allowedRoles: ['SUPER_ADMIN', 'ADMIN_STAFF'] },
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then((m) => m.DashboardModule)
      },
      // Admin-only routes
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users.module').then((m) => m.UsersModule)
      },
      {
        path: 'access-control',
        loadChildren: () =>
          import('./features/access-control/access-control.module').then((m) => m.AccessControlModule)
      },
      {
        path: 'companies',
        loadChildren: () =>
          import('./features/companies/companies.module').then((m) => m.CompaniesModule)
      },
      {
        path: 'vendors',
        loadChildren: () =>
          import('./features/vendors/vendors.module').then((m) => m.VendorsModule)
      },
      {
        path: 'buyers',
        loadChildren: () =>
          import('./features/buyers/buyers.module').then((m) => m.BuyersModule)
      },
      {
        path: 'categories',
        loadChildren: () =>
          import('./features/categories/categories.module').then((m) => m.CategoriesModule)
      },
      {
        path: 'subcategories',
        loadChildren: () =>
          import('./features/subcategories/subcategories.module').then((m) => m.SubcategoriesModule)
      },
      {
        path: 'brands',
        loadChildren: () =>
          import('./features/brands/brands.module').then((m) => m.BrandsModule)
      },
      {
        path: 'units',
        loadChildren: () =>
          import('./features/units/units.module').then((m) => m.UnitsModule)
      },
      {
        path: 'product-attributes',
        loadChildren: () =>
          import('./features/product-attributes/product-attributes.module').then((m) => m.ProductAttributesModule)
      },
      {
        path: 'product-attribute-values',
        loadChildren: () =>
          import('./features/product-attribute-values/product-attribute-values.module').then(
            (m) => m.ProductAttributeValuesModule
          )
      },
      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/products.module').then((m) => m.ProductsModule)
      },
      {
        path: 'product-media',
        loadChildren: () =>
          import('./features/product-media/product-media.module').then((m) => m.ProductMediaModule)
      },
      {
        path: 'product-variants',
        loadChildren: () =>
          import('./features/product-variants/product-variants.module').then((m) => m.ProductVariantsModule)
      },
      {
        path: 'product-variant-attributes',
        loadChildren: () =>
          import('./features/product-variant-attributes/product-variant-attributes.module').then(
            (m) => m.ProductVariantAttributesModule
          )
      },
      {
        path: 'warehouses',
        loadChildren: () =>
          import('./features/warehouses/warehouses.module').then((m) => m.WarehousesModule)
      },
      {
        path: 'inventory-levels',
        loadChildren: () =>
          import('./features/inventory-levels/inventory-levels.module').then((m) => m.InventoryLevelsModule)
      },
      {
        path: 'inventory-transactions',
        loadChildren: () =>
          import('./features/inventory-transactions/inventory-transactions.module').then(
            (m) => m.InventoryTransactionsModule
          )
      },
      {
        path: 'carts',
        loadChildren: () =>
          import('./features/carts/carts.module').then((m) => m.CartsModule)
      },
      {
        path: 'cart-items',
        loadChildren: () =>
          import('./features/cart-items/cart-items.module').then((m) => m.CartItemsModule)
      },
      {
        path: 'quotations',
        loadChildren: () =>
          import('./features/quotations/quotations.module').then((m) => m.QuotationsModule)
      },
      {
        path: 'quotation-items',
        loadChildren: () =>
          import('./features/quotation-items/quotation-items.module').then((m) => m.QuotationItemsModule)
      },
      {
        path: 'orders',
        loadChildren: () =>
          import('./features/orders/orders.module').then((m) => m.OrdersModule)
      },
      {
        path: 'order-items',
        loadChildren: () =>
          import('./features/order-items/order-items.module').then((m) => m.OrderItemsModule)
      },
      {
        path: 'invoices',
        loadChildren: () =>
          import('./features/invoices/invoices.module').then((m) => m.InvoicesModule)
      },
      {
        path: 'invoice-items',
        loadChildren: () =>
          import('./features/invoice-items/invoice-items.module').then((m) => m.InvoiceItemsModule)
      },
      {
        path: 'payments',
        loadChildren: () =>
          import('./features/payments/payments.module').then((m) => m.PaymentsModule)
      },
      {
        path: 'payment-allocations',
        loadChildren: () =>
          import('./features/payment-allocations/payment-allocations.module').then((m) => m.PaymentAllocationsModule)
      },
      {
        path: 'shipments',
        loadChildren: () =>
          import('./features/shipments/shipments.module').then((m) => m.ShipmentsModule)
      },
      {
        path: 'approvals',
        loadChildren: () =>
          import('./features/approvals/approvals.module').then((m) => m.ApprovalsModule)
      },
      {
        path: 'reports',
        loadChildren: () =>
          import('./features/reports/reports.module').then((m) => m.ReportsModule)
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./features/settings/settings.module').then((m) => m.SettingsModule)
      },
      {
        path: 'workbench',
        loadChildren: () =>
          import('./features/workbench/workbench.module').then((m) => m.WorkbenchModule)
      }
    ]
  },
  // Fallback route - redirect to landing page
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
