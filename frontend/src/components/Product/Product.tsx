import { FormEvent, useState } from "react";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/format";
import { DangerButton, FormGrid, Panel, StockBadge, Table } from "./ProductStyles";

export default function Product() {
  const { products, addProduct, removeProduct } = useApp();
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addProduct({
        name,
        sku,
        price,
        stock_quantity: Number(stock),
      });
      setName("");
      setSku("");
      setPrice("");
      setStock("0");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Panel>
      <FormGrid onSubmit={onSubmit}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          SKU
          <input value={sku} onChange={(e) => setSku(e.target.value)} required />
        </label>
        <label>
          Price
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </label>
        <label>
          Stock
          <input
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Add product"}
        </button>
      </FormGrid>

      <div style={{ overflowX: "auto" }}>
        <Table>
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>{formatMoney(p.price)}</td>
                <td>
                  <StockBadge $low={p.stock_quantity <= 3}>{p.stock_quantity}</StockBadge>
                </td>
                <td>
                  <DangerButton type="button" onClick={() => void removeProduct(p.id)}>
                    Delete
                  </DangerButton>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5}>No products yet.</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </Panel>
  );
}
