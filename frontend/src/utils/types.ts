export interface Product {
  id: number;
  name: string;
  sku: string;
  price: string;
  stock_quantity: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
}

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  unit_price: string;
  product_name?: string;
  product_sku?: string;
}

export interface Order {
  id: number;
  customer_id: number;
  status: string;
  created_at: string;
  items: OrderItem[];
  customer_name?: string;
}

export interface OrderLineInput {
  product_id: number;
  quantity: number;
}
