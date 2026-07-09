export interface SidebarMenuItem {
  id: string;
  label: string;
  icon?: string;
  route?: string;
  exact?: boolean;
  children?: SidebarMenuItem[];
  requiredPermissions?: string[];
  allowedRoles?: string[];
}

export interface SidebarMenuSection {
  sectionTitle?: string;
  items: SidebarMenuItem[];
}

export const SIDEBAR_MENU: SidebarMenuSection[] = [
  {
    sectionTitle: 'OPERATIONS',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'bi bi-grid-1x2-fill',
        route: '/dashboard',
        exact: true
      },
      {
        id: 'identityAccess',
        label: 'Identity & Access',
        icon: 'bi bi-shield-lock-fill',
        requiredPermissions: ['IAM_ACCESS'],
        children: [
          {
            id: 'users',
            label: 'Users',
            route: '/users/list',
            requiredPermissions: ['IAM_ACCESS']
          },
          {
            id: 'rolesAccess',
            label: 'Roles & Permissions',
            route: '/access-control/roles/list',
            requiredPermissions: ['IAM_ACCESS']
          },
          {
            id: 'permissionMatrix',
            label: 'Permission Matrix',
            route: '/access-control/permissions/list',
            requiredPermissions: ['IAM_ACCESS']
          }
        ]
      },
      {
        id: 'companies',
        label: 'Companies',
        icon: 'bi bi-buildings-fill',
        requiredPermissions: ['COMPANY_ACCESS'],
        children: [
          {
            id: 'companyList',
            label: 'Company List',
            route: '/companies/list',
            requiredPermissions: ['COMPANY_ACCESS']
          },
          {
            id: 'companyCreate',
            label: 'Add Company',
            route: '/companies/create',
            requiredPermissions: ['COMPANY_ACCESS']
          }
        ]
      },
      {
        id: 'vendors',
        label: 'Vendors',
        icon: 'bi bi-people-fill',
        requiredPermissions: ['VENDOR_ACCESS'],
        children: [
          {
            id: 'vendorList',
            label: 'Vendor List',
            route: '/vendors/list',
            requiredPermissions: ['VENDOR_ACCESS']
          },
          {
            id: 'vendorCreate',
            label: 'Add Vendor',
            route: '/vendors/create',
            requiredPermissions: ['VENDOR_ACCESS']
          },
          {
            id: 'vendorApprovalQueue',
            label: 'Approval Queue',
            route: '/vendors/approval-queue',
            requiredPermissions: ['VENDOR_ACCESS']
          },
          {
            id: 'vendorDocumentReview',
            label: 'Document Review',
            route: '/vendors/document-review',
            requiredPermissions: ['VENDOR_ACCESS']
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
            route: '/buyers/list'
          },
          {
            id: 'buyerCreate',
            label: 'Add Buyer',
            route: '/buyers/create'
          }
        ]
      },
      {
        id: 'catalog',
        label: 'Catalog',
        icon: 'bi bi-diagram-3-fill',
        requiredPermissions: ['CATALOG_ACCESS'],
        children: [
          {
            id: 'categoryList',
            label: 'Categories',
            route: '/categories/list',
            requiredPermissions: ['CATALOG_ACCESS']
          },
          {
            id: 'subcategoryList',
            label: 'Subcategories',
            route: '/subcategories/list',
            requiredPermissions: ['CATALOG_ACCESS']
          },
          {
            id: 'brandList',
            label: 'Brands',
            route: '/brands/list',
            requiredPermissions: ['CATALOG_ACCESS']
          },
          {
            id: 'unitList',
            label: 'Units',
            route: '/units/list',
            requiredPermissions: ['CATALOG_ACCESS']
          },
          {
            id: 'productAttributeList',
            label: 'Product Attributes',
            route: '/product-attributes/list',
            requiredPermissions: ['CATALOG_ACCESS']
          },
          {
            id: 'productAttributeValueList',
            label: 'Attribute Values',
            route: '/product-attribute-values/list',
            requiredPermissions: ['CATALOG_ACCESS']
          }
        ]
      },
      {
        id: 'products',
        label: 'Products',
        icon: 'bi bi-box-seam-fill',
        requiredPermissions: ['PRODUCT_ACCESS'],
        children: [
          {
            id: 'productList',
            label: 'Product List',
            route: '/products/list',
            requiredPermissions: ['PRODUCT_ACCESS']
          },
          {
            id: 'productCreate',
            label: 'Add Product',
            route: '/products/create',
            requiredPermissions: ['PRODUCT_ACCESS']
          },
          {
            id: 'productApprovals',
            label: 'Approval Queue',
            route: '/products/approvals',
            requiredPermissions: ['PRODUCT_ACCESS']
          },
          {
            id: 'productVariants',
            label: 'Variants',
            route: '/product-variants/list/1',
            requiredPermissions: ['PRODUCT_ACCESS']
          },
          {
            id: 'productMedia',
            label: 'Media',
            route: '/product-media/upload/1',
            requiredPermissions: ['PRODUCT_ACCESS']
          },
          {
            id: 'variantAttributes',
            label: 'Variant Attributes',
            route: '/product-variant-attributes/map/1',
            requiredPermissions: ['PRODUCT_ACCESS']
          }
        ]
      },
      {
        id: 'inventory',
        label: 'Inventory',
        icon: 'bi bi-boxes',
        requiredPermissions: ['INVENTORY_ACCESS'],
        children: [
          {
            id: 'warehouseList',
            label: 'Warehouses',
            route: '/warehouses/list',
            requiredPermissions: ['INVENTORY_ACCESS']
          },
          {
            id: 'warehouseCreate',
            label: 'Add Warehouse',
            route: '/warehouses/create',
            requiredPermissions: ['INVENTORY_ACCESS']
          },
          {
            id: 'inventoryLevelList',
            label: 'Inventory Levels',
            route: '/inventory-levels/list',
            requiredPermissions: ['INVENTORY_ACCESS']
          },
          {
            id: 'inventoryTransactionList',
            label: 'Inventory Transactions',
            route: '/inventory-transactions/list',
            requiredPermissions: ['INVENTORY_ACCESS']
          }
        ]
      },

      {
        id: 'cart',
        label: 'Cart',
        icon: 'bi bi-cart-fill',
        requiredPermissions: ['CART_ACCESS'],
        children: [
          {
            id: 'shoppingCart',
            label: 'Shopping Cart',
            route: '/carts/shopping-cart',
            icon: 'bi bi-cart-check'
          },
          {
            id: 'cartList',
            label: 'Cart List',
            route: '/carts/list',
            requiredPermissions: ['CART_ACCESS']
          },
          {
            id: 'cartCreate',
            label: 'Create Cart',
            route: '/carts/create',
            requiredPermissions: ['CART_ACCESS']
          },
          {
            id: 'cartItems',
            label: 'Cart Items',
            route: '/cart-items/list/1',
            requiredPermissions: ['CART_ACCESS']
          }
        ]
      },

      {
        id: 'quotation',
        label: 'Quotations',
        icon: 'bi bi-file-earmark-text-fill',
        requiredPermissions: ['QUOTATION_ACCESS'],
        children: [
          {
            id: 'quotationList',
            label: 'Quotation List',
            route: '/quotations/list',
            requiredPermissions: ['QUOTATION_ACCESS']
          },
          {
            id: 'quotationCreate',
            label: 'Create Quotation',
            route: '/quotations/create',
            requiredPermissions: ['QUOTATION_ACCESS']
          },
          {
            id: 'quotationItems',
            label: 'Quotation Items',
            route: '/quotation-items/list/1',
            requiredPermissions: ['QUOTATION_ACCESS']
          }
        ]
      },
      {
        id: 'orders',
        label: 'Orders',
        icon: 'bi bi-bag-check-fill',
        requiredPermissions: ['ORDER_ACCESS'],
        children: [
          {
            id: 'orderList',
            label: 'Order List',
            route: '/orders/list',
            requiredPermissions: ['ORDER_ACCESS']
          },
          {
            id: 'orderCreate',
            label: 'Create Order',
            route: '/orders/create',
            requiredPermissions: ['ORDER_ACCESS']
          },
          {
            id: 'checkout',
            label: 'Checkout',
            route: '/orders/checkout',
            requiredPermissions: ['ORDER_ACCESS']
          },
          {
            id: 'orderItems',
            label: 'Order Items',
            route: '/order-items/list/1',
            requiredPermissions: ['ORDER_ACCESS']
          }
        ]
      },
      {
        id: 'invoices',
        label: 'Invoices',
        icon: 'bi bi-receipt-cutoff',
        requiredPermissions: ['INVOICE_ACCESS'],
        children: [
          {
            id: 'invoiceList',
            label: 'Invoice List',
            route: '/invoices/list',
            requiredPermissions: ['INVOICE_ACCESS']
          },
          {
            id: 'invoiceCreate',
            label: 'Create Invoice',
            route: '/invoices/create',
            requiredPermissions: ['INVOICE_ACCESS']
          },
          {
            id: 'invoiceItems',
            label: 'Invoice Items',
            route: '/invoice-items/list/1',
            requiredPermissions: ['INVOICE_ACCESS']
          }
        ]
      }
    ]
  },
  {
    sectionTitle: 'FINANCE & LOGISTICS',
    items: [
      {
        id: 'payments',
        label: 'Payments',
        icon: 'bi bi-cash-coin',
        requiredPermissions: ['PAYMENT_ACCESS'],
        children: [
          {
            id: 'paymentList',
            label: 'Payment List',
            route: '/payments/list',
            requiredPermissions: ['PAYMENT_ACCESS']
          },
          {
            id: 'paymentCreate',
            label: 'Record Payment',
            route: '/payments/create',
            requiredPermissions: ['PAYMENT_ACCESS']
          },
          {
            id: 'paymentAllocations',
            label: 'Allocations',
            route: '/payment-allocations/list',
            requiredPermissions: ['PAYMENT_ACCESS']
          }
        ]
      },
      {
        id: 'shipments',
        label: 'Shipments',
        icon: 'bi bi-truck',
        requiredPermissions: ['SHIPMENT_ACCESS'],
        children: [
          {
            id: 'shipmentList',
            label: 'Shipment List',
            route: '/shipments/list',
            requiredPermissions: ['SHIPMENT_ACCESS']
          },
          {
            id: 'shipmentCreate',
            label: 'Create Shipment',
            route: '/shipments/create',
            requiredPermissions: ['SHIPMENT_ACCESS']
          },
          {
            id: 'shipmentTracking',
            label: 'Tracking View',
            route: '/shipments/tracking/1',
            requiredPermissions: ['SHIPMENT_ACCESS']
          }
        ]
      },
      {
        id: 'service',
        label: 'Farm Service',
        icon: 'bi bi-server ',
        requiredPermissions: ['SERVICE_ACCESS'],
        children: [
          {
            id: 'soiltest',
            label: 'Soil Test',
            route: ' ',
            requiredPermissions: ['SERVICE_ACCESS ']
          },
          {
            id: 'weathertest',
            label: 'Weather Update',
            route: ' ',
            requiredPermissions: ['SERVICE_ACCESS ']
          },
          {
            id: 'yeildtest',
            label: 'Yield Prediction',
            route: ' ',
            requiredPermissions: ['SERVICE_ACCESS ']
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
        label: 'Workflow',
        icon: 'bi bi-diagram-2-fill',
        route: '/approvals/dashboard',
        requiredPermissions: ['WORKFLOW_ACCESS']
      },
      {
        id: 'reports',
        label: 'Reports',
        icon: 'bi bi-bar-chart-line-fill',
        route: '/reports/dashboard',
        allowedRoles: ['SUPER_ADMIN', 'ADMIN_STAFF']
      }
    ]
  },
  {
    sectionTitle: 'SETTINGS',
    items: [
      {
        id: 'configuration',
        label: 'Configuration',
        icon: 'bi bi-sliders',
        route: '/settings/dashboard',
        allowedRoles: ['SUPER_ADMIN', 'ADMIN_STAFF']
      }
    ]
  }
];
