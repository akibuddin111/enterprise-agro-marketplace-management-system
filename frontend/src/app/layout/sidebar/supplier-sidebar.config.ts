import { SidebarMenuSection } from './sidebar-menu.config';

export const SUPPLIER_SIDEBAR_MENU: SidebarMenuSection[] = [
  {
    sectionTitle: 'SUPPLIER OPERATIONS',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'bi bi-grid-1x2-fill',
        route: '/supplier/dashboard',
        exact: true
      },
      {
        id: 'catalog',
        label: 'My Catalog',
        icon: 'bi bi-box-seam-fill',
        children: [
          {
            id: 'productList',
            label: 'Product List',
            route: '/supplier/products/list'
          },
          {
            id: 'productCreate',
            label: 'Add Product',
            route: '/supplier/products/create'
          },
          {
            id: 'productVariants',
            label: 'Product Variants',
            route: '/supplier/product-variants'
          },
          {
            id: 'productMedia',
            label: 'Product Media',
            route: '/supplier/product-media'
          }
        ]
      },
      {
        id: 'quotations',
        label: 'Quotations',
        icon: 'bi bi-file-earmark-text-fill',
        children: [
          {
            id: 'quotationList',
            label: 'Quotation Requests',
            route: '/supplier/quotations'
          },
          {
            id: 'quotationCreate',
            label: 'Create Quotation',
            route: '/supplier/quotations/create'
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
            route: '/supplier/orders'
          },
          {
            id: 'orderCreate',
            label: 'Create Order',
            route: '/supplier/orders/create'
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
            route: '/supplier/shipments'
          },
          {
            id: 'shipmentCreate',
            label: 'Create Shipment',
            route: '/supplier/shipments/create'
          },
          {
            id: 'shipmentTracking',
            label: 'Track Shipments',
            route: '/supplier/shipments/tracking'
          }
        ]
      },
      {
        id: 'inventory',
        label: 'Inventory',
        icon: 'bi bi-boxes',
        children: [
          {
            id: 'inventoryLevels',
            label: 'Inventory Levels',
            route: '/supplier/inventory'
          },
          {
            id: 'inventoryTransactions',
            label: 'Stock Movements',
            route: '/supplier/inventory/transactions'
          },
          {
            id: 'warehouses',
            label: 'Warehouses',
            route: '/supplier/warehouses'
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
            route: '/supplier/invoices'
          },
          {
            id: 'invoiceCreate',
            label: 'Create Invoice',
            route: '/supplier/invoices/create'
          }
        ]
      }
    ]
  },
  {
    sectionTitle: 'ACCOUNT',
    items: [
      {
        id: 'companyProfile',
        label: 'Company Profile',
        icon: 'bi bi-buildings-fill',
        route: '/supplier/company'
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: 'bi bi-gear-fill',
        route: '/supplier/settings'
      }
    ]
  }
];