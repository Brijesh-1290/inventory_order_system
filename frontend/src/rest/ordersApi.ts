import { api } from "./client";
import type { Order, OrderLineInput } from "../utils/types";

export async function fetchOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>("/orders");
  return data;
}

export async function createOrder(
  customerId: number,
  items: OrderLineInput[]
): Promise<Order> {
  const { data } = await api.post<Order>("/orders", {
    customer_id: customerId,
    items,
  });
  return data;
}
