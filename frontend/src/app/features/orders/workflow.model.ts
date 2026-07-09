/**
 * Workflow Models for Order Management
 * These models align with the Phase 1-4 backend workflow endpoints
 */

// Comprehensive Order Details Response
export interface OrderDetailsResponse {
  order: OrderInfo;
  invoice: InvoiceDetails;
  shipment: ShipmentDetails;
  inventoryTransactions: InventoryTransactionSummary[];
  statusHistory: OrderStatusHistoryItem[];
}

// Order Information
export interface OrderInfo {
  id: number;
  orderCode: string;
  lifecycleStatus: string;
  approvalStatus: string;
  financialStatus: string;
  shipmentStatus: string;
  orderDate: string;
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  grandTotal: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
  company: CompanyInfo;
}

export interface CompanyInfo {
  id: number;
  companyName: string;
  companyCode: string;
}

// Invoice Details
export interface InvoiceDetails {
  id: number;
  invoiceCode: string;
  lifecycleStatus: string;
  financialStatus: string;
  invoiceDate: string;
  dueDate: string;
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  grandTotal: number;
  paidTotal: number;
  dueTotal: number;
  createdAt: string;
  items: InvoiceItemSummary[];
}

export interface InvoiceItemSummary {
  id: number;
  productName: string;
  variantCode: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

// Shipment Details
export interface ShipmentDetails {
  id: number;
  shipmentCode: string;
  shipmentStatus: string;
  courierName: string;
  trackingNumber: string;
  dispatchDate: string;
  estimatedDeliveryDate: string;
  deliveredDate: string;
  notes: string;
  createdAt: string;
  items: ShipmentItemSummary[];
  trackingHistory: ShipmentStatusHistoryItem[];
}

export interface ShipmentItemSummary {
  id: number;
  productVariantName: string;
  variantCode: string;
  quantity: number;
}

export interface ShipmentStatusHistoryItem {
  id: number;
  oldStatus: string;
  newStatus: string;
  remarks: string;
  changedBy: string;
  changedAt: string;
}

// Inventory Transaction Summary
export interface InventoryTransactionSummary {
  id: number;
  transactionCode: string;
  transactionType: string;
  variantCode: string;
  quantityChange: number;
  warehouseName: string;
  referenceType: string;
  referenceId: string;
  createdAt: string;
}

// Order Status History
export interface OrderStatusHistoryItem {
  id: number;
  statusType: string;
  oldStatus: string;
  newStatus: string;
  changedBy: string;
  changedAt: string;
  remarks: string;
}

// Simple Order Response (for basic operations)
export interface OrderResponse {
  id: number;
  orderCode: string;
  lifecycleStatus: string;
  approvalStatus: string;
  financialStatus: string;
  shipmentStatus: string;
  grandTotal: number;
}

// Status Badges for UI
export interface StatusBadge {
  text: string;
  class: string; // Bootstrap CSS class
}

// Action Buttons
export interface ActionButton {
  label: string;
  icon: string;
  class: string;
  action: () => void;
  visible: boolean;
}
