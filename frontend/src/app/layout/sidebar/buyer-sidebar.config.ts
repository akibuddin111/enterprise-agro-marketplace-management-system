import { SidebarMenuSection } from './sidebar-menu.config';

export const BUYER_SIDEBAR_MENU: SidebarMenuSection[] = [
  {
    sectionTitle: 'BUYER OPERATIONS',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'bi bi-grid-1x2-fill',
        route: '/buyer/dashboard',
        exact: true
      },
      {
        id: 'browse',
        label: 'Marketplace',
        icon: 'bi bi-shop',
        children: [
          {
            id: 'browseProducts',
            label: 'Browse Products',
            route: '/buyer/products'
          },
          {
            id: 'searchSuppliers',
            label: 'Find Suppliers',
            route: '/buyer/suppliers'
          },
          {
            id: 'categories',
            label: 'Categories',
            route: '/buyer/categories'
          }
        ]
      },
      {
        id: 'cart',
        label: 'Shopping Cart',
        icon: 'bi bi-cart-fill',
        children: [
          {
            id: 'myCart',
            label: 'My Cart',
            route: '/buyer/cart'
          },
          {
            id: 'savedItems',
            label: 'Saved Items',
            route: '/buyer/saved'
          }
        ]
      },
      {
        id: 'quotations',
        label: 'Quotations',
        icon: 'bi bi-file-earmark-text-fill',
        children: [
          {
            id: 'myQuotations',
            label: 'My Quotations',
            route: '/buyer/quotations'
          },
          {
            id: 'requestQuote',
            label: 'Request Quote',
            route: '/buyer/quotations/create'
          },
          {
            id: 'compareQuotes',
            label: 'Compare Quotes',
            route: '/buyer/quotations/compare'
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
            label: 'My Orders',
            route: '/buyer/orders'
          },
          {
            id: 'orderTracking',
            label: 'Track Orders',
            route: '/buyer/orders/tracking'
          },
          {
            id: 'orderHistory',
            label: 'Order History',
            route: '/buyer/orders/history'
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
            route: '/buyer/invoices'
          },
          {
            id: 'dueInvoices',
            label: 'Due Invoices',
            route: '/buyer/invoices/due'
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
            label: 'Payment History',
            route: '/buyer/payments'
          },
          {
            id: 'makePayment',
            label: 'Make Payment',
            route: '/buyer/payments/create'
          },
          {
            id: 'paymentMethods',
            label: 'Payment Methods',
            route: '/buyer/payments/methods'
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
        route: '/buyer/company'
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: 'bi bi-gear-fill',
        route: '/buyer/settings'
      },
      {
        id: 'help',
        label: 'Help Center',
        icon: 'bi bi-question-circle-fill',
        route: '/buyer/help'
      }
    ]
  }
];