export interface CartItemRecord {
  id?: number;
  cartId?: number;
  productId?: number;
  productName?: string;
  variantId?: number;
  variantCode?: string;
  quantity: number;
  unitPrice?: number;
  createdAt?: string;
  updatedAt?: string;
}
