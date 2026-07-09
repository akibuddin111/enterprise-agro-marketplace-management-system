export interface ShipmentItemRecord {
  id?: number;
  orderItemId?: number;
  productVariantId?: number;
  productVariantName: string;
  quantity: number;
}

export interface ShipmentTrackingRecord {
  id?: number;
  oldStatus?: string;
  newStatus: string;
  remarks: string;
  changedBy: string;
  changedAt: string;
}

export interface ShipmentRecord {
  id?: number;
  shipmentCode: string;
  orderId?: number;
  orderCode?: string;
  vendorId?: number;
  vendorName?: string;
  warehouseId?: number;
  warehouseName?: string;
  companyId?: number;
  companyName?: string;
  shippingAddressLabel?: string;
  shipmentStatus: 'PENDING' | 'PICKED' | 'DISPATCHED' | 'IN_TRANSIT' | 'DELIVERED' | 'RETURNED' | 'CANCELLED';
  courierName?: string;
  trackingNumber?: string;
  dispatchDate?: string;
  estimatedDeliveryDate?: string;
  deliveredDate?: string;
  notes?: string;
  items: ShipmentItemRecord[];
  trackingHistory: ShipmentTrackingRecord[];
  createdAt?: string;
  updatedAt?: string;
}
