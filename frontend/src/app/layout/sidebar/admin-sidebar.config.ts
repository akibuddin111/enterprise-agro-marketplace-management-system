import { SidebarMenuSection } from './sidebar-menu.config';

export const ADMIN_SIDEBAR_MENU: SidebarMenuSection[] = [
  {
    sectionTitle: 'PLATFORM OPERATIONS',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'bi bi-grid-1x2-fill',
        route: '/admin/dashboard',
        exact: true
      },
      {
        id: 'identityAccess',
        label: 'Identity & Access',
        icon: 'bi bi-shield-lock-fill',
        children: [
          {
            id: 'users',
            label: 'Users',
            route: '/admin/users'
          },
          {
            id: 'rolesAccess',
            label: 'Roles & Permissions',
            route: '/admin/access-control/roles'
          },
          {
            id: 'permissionMatrix',
            label: 'Permission Matrix',
            route: '/admin/access-control/permissions'
          }
        ]
      },
      {
        id: 'companies',
        label: 'Companies',
        icon: 'bi bi-buildings-fill',
        children: [
          {
            id: 'companyList',
            label: 'Company List',
            route: '/admin/companies'
          },
          {
            id: 'companyCreate',
            label: 'Add Company',
            route: '/admin/companies/create'
          }
        ]
      },
      {
        id: 'vendors',
        label: 'Vendors',
        icon: 'bi bi-people-fill',
        children: [
          {
            id: 'vendorList',
            label: 'Vendor List',
            route: '/admin/vendors'
          },
          {
            id: 'vendorCreate',
            label: 'Add Vendor',
            route: '/admin/vendors/create'
          },
          {
            id: 'vendorApprovalQueue',
            label: 'Approval Queue',
            route: '/admin/vendors/approvals'
          },
          {
            id: 'vendorDocumentReview',
            label: 'Document Review',
            route: '/admin/vendors/documents'
          }
        ]
      },
      {
        id: 'buyers',
        label: 'Buyers',
        icon: 'bi bi-person-lines-fill',
        children: [
          {
            id: 'buyerList',
            label: 'Buyer List',
            route: '/admin/buyers'
          },
          {
            id: 'buyerCreate',
            label: 'Add Buyer',
            route: '/admin/buyers/create'
          }
        ]
      },
      {
        id: 'catalog',
        label: 'Catalog',
        icon: 'bi bi-diagram-3-fill',
        children: [
          {
            id: 'categoryList',
            label: 'Categories',
            route: '/admin/categories'
          },
          {
            id: 'subcategoryList',
            label: 'Subcategories',
            route: '/admin/subcategories'
          },
          {
            id: 'brandList',
            label: 'Brands',
            route: '/admin/brands'
          },
          {
            id: 'unitList',
            label: 'Units',
            route: '/admin/units'
          },
          {
            id: 'productAttributeList',
            label: 'Product Attributes',
            route: '/admin/product-attributes'
          }
        ]
      },
      {
        id: 'products',
        label: 'Products',
        icon: 'bi bi-box-seam-fill',
        children: [
          {
            id: 'productList',
            label: 'Product List',
            route: '/admin/products'
          },
          {
            id: 'productApprovals',
            label: 'Product Approvals',
            route: '/admin/products/approvals'
          },
          {
            id: 'productVariants',
            label: 'Product Variants',
            route: '/admin/product-variants'
          },
          {
            id: 'productMedia',
            label: 'Product Media',
            route: '/admin/product-media'
          }
        ]
      },
      {
        id: 'inventory',
        label: 'Inventory',
        icon: 'bi bi-boxes',
        children: [
          {
            id: 'warehouseList',
            label: 'Warehouses',
            route: '/admin/warehouses'
          },
          {
            id: 'inventoryLevelList',
            label: 'Inventory Levels',
            route: '/admin/inventory-levels'
          },
          {
            id: 'inventoryTransactionList',
            label: 'Inventory Transactions',
            route: '/admin/inventory-transactions'
          }
        ]
      },
      {
        id: 'orders',
        label: 'Orders',
        icon: 'bi bi-bag-check-fill',
        children: [
          {
            id: 'orderList',
            label: 'Order List',
            route: '/admin/orders'
          },
          {
            id: 'orderDetails',
            label: 'Order Details',
            route: '/admin/orders/details'
          }
        ]
      },
      {
        id: 'shipments',
        label: 'Shipments',
        icon: 'bi bi-truck',
        children: [
          {
            id: 'shipmentList',
            label: 'Shipment List',
            route: '/admin/shipments'
          },
          {
            id: 'shipmentTracking',
            label: 'Tracking View',
            route: '/admin/shipments/tracking/1'
          }
        ]
      },
      {
        id: 'invoices',
        label: 'Invoices',
        icon: 'bi bi-receipt-cutoff',
        children: [
          {
            id: 'invoiceList',
            label: 'Invoice List',
            route: '/admin/invoices'
          },
          {
            id: 'invoiceCreate',
            label: 'Create Invoice',
            route: '/admin/invoices/create'
          }
        ]
      },
      {
        id: 'payments',
        label: 'Payments',
        icon: 'bi bi-cash-coin',
        children: [
          {
            id: 'paymentList',
            label: 'Payment List',
            route: '/admin/payments'
          },
          {
            id: 'paymentCreate',
            label: 'Record Payment',
            route: '/admin/payments/create'
          },
          {
            id: 'paymentAllocations',
            label: 'Payment Allocations',
            route: '/admin/payment-allocations'
          }
        ]
      }
    ]
  },
  {
    sectionTitle: 'GOVERNANCE',
    items: [
      {
        id: 'workflowApprovals',
        label: 'Workflow Approvals',
        icon: 'bi bi-diagram-2-fill',
        route: '/admin/approvals/dashboard'
      },
      {
        id: 'reports',
        label: 'Reports',
        icon: 'bi bi-bar-chart-line-fill',
        route: '/admin/reports'
      }
    ]
  },
  {
    sectionTitle: 'SETTINGS',
    items: [
      {
        id: 'configuration',
        label: 'Platform Settings',
        icon: 'bi bi-sliders',
        route: '/admin/settings'
      },
      {
        id: 'system',
        label: 'System Configuration',
        icon: 'bi bi-gear-fill',
        route: '/admin/settings/system'
      }
    ]
  }
];
