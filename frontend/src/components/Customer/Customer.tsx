import { FormEvent, useState } from "react";
import { useApp } from "../../context/AppContext";
import { DangerButton, Email, FormGrid, Panel, Table } from "./CustomerStyles";

export default function Customer() {
  const { customers, addCustomer, removeCustomer } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addCustomer({ name, email });
      setName("");
      setEmail("");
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
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Add customer"}
        </button>
      </FormGrid>

      <div style={{ overflowX: "auto" }}>
        <Table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>
                  <Email>{c.email}</Email>
                </td>
                <td>
                  <DangerButton type="button" onClick={() => void removeCustomer(c.id)}>
                    Delete
                  </DangerButton>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan={3}>No customers yet.</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </Panel>
  );
}
