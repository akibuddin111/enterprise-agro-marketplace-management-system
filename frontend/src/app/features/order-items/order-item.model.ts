export interface OrderItemRecord {
  id?: number;
  orderId?: number;
  variantId?: number;
  variantCode?: string;
  quantity: number;
  unitPrice?: number;
  totalPrice?: number;
  createdAt?: string;
  updatedAt?: string;
}
