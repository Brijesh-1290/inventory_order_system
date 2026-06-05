import { FormEvent, useState } from "react";
import { useApp } from "../../context/AppContext";
import { formatDate, formatMoney } from "../../utils/format";
import type { OrderLineInput } from "../../utils/types";
import {
  AddItemButton,
  FieldLabel,
  FormActions,
  LineRow,
  OrderCard,
  Panel,
  PrimaryButton,
  QuantityField,
  QuantityInput,
  RemoveLineButton,
  StyledSelect,
} from "./OrderStyles";

export default function Order() {
  const { products, customers, orders, placeOrder } = useApp();
  const [customerId, setCustomerId] = useState("");
  const [lines, setLines] = useState<OrderLineInput[]>([{ product_id: 0, quantity: 1 }]);
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cid = Number(customerId);
    const validLines = lines.filter((l) => l.product_id > 0 && l.quantity > 0);
    if (!cid || validLines.length === 0) return;

    setSaving(true);
    try {
      await placeOrder(cid, validLines);
      setLines([{ product_id: 0, quantity: 1 }]);
    } finally {
      setSaving(false);
    }
  };

  const updateLine = (index: number, patch: Partial<OrderLineInput>) => {
    setLines((prev) => prev.map((line, i) => (i === index ? { ...line, ...patch } : line)));
  };

  const addLine = () => setLines((prev) => [...prev, { product_id: 0, quantity: 1 }]);

  const removeLine = (index: number) =>
    setLines((prev) => prev.filter((_, i) => i !== index));

  return (
    <>
      <Panel>
        <form onSubmit={onSubmit}>
          <LineRow $showRemove={false} style={{ marginBottom: "1rem" }}>
            <FieldLabel>
              Customer
              <StyledSelect
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                required
              >
                <option value="">Select customer</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.email})
                  </option>
                ))}
              </StyledSelect>
            </FieldLabel>
          </LineRow>

          {lines.map((line, index) => {
            const isFirstLine = index === 0;
            return (
              <LineRow key={index} $showRemove={!isFirstLine}>
                <FieldLabel>
                  {isFirstLine ? "Product" : `Product ${index + 1}`}
                  <StyledSelect
                    value={line.product_id || ""}
                    onChange={(e) => updateLine(index, { product_id: Number(e.target.value) })}
                    required
                  >
                    <option value="">Select product</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — stock {p.stock_quantity}
                      </option>
                    ))}
                  </StyledSelect>
                </FieldLabel>
                <QuantityField>
                  Quantity
                  <QuantityInput
                    type="number"
                    min={1}
                    value={line.quantity}
                    onChange={(e) => updateLine(index, { quantity: Number(e.target.value) })}
                    required
                  />
                </QuantityField>
                {!isFirstLine && (
                  <RemoveLineButton type="button" onClick={() => removeLine(index)}>
                    Remove
                  </RemoveLineButton>
                )}
              </LineRow>
            );
          })}

          <FormActions>
            <AddItemButton type="button" onClick={addLine}>
              Add new item
            </AddItemButton>
            <PrimaryButton type="submit" disabled={saving}>
              {saving ? "Placing…" : "Place order"}
            </PrimaryButton>
          </FormActions>
        </form>
      </Panel>

      <div style={{ marginTop: "1.25rem" }}>
        <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem", color: "#94a3b8" }}>
          Recent orders
        </h2>
        {orders.map((order) => (
          <OrderCard key={order.id}>
            <header>
              <strong>Order #{order.id}</strong>
              <span>{order.customer_name ?? `Customer ${order.customer_id}`}</span>
              <span>{formatDate(order.created_at)}</span>
            </header>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.product_name ?? `Product ${item.product_id}`} × {item.quantity} @{" "}
                  {formatMoney(item.unit_price)}
                </li>
              ))}
            </ul>
          </OrderCard>
        ))}
        {orders.length === 0 && <p style={{ color: "#64748b" }}>No orders placed yet.</p>}
      </div>
    </>
  );
}
