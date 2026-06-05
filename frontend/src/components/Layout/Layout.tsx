import { NavLink, Outlet } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { Banner, Brand, Header, Main, Nav, Shell } from "./LayoutStyles";

export default function Layout() {
  const { error, clearError, loading } = useApp();

  return (
    <Shell>
      <Header>
        <Brand>
          <h1>Inventory & Orders</h1>
          <p>Stock-aware order management</p>
        </Brand>
        <Nav>
          <NavLink to="/" end>
            Products
          </NavLink>
          <NavLink to="/customers">Customers</NavLink>
          <NavLink to="/orders">Orders</NavLink>
        </Nav>
      </Header>
      <Main>
        {error && (
          <Banner>
            <span>{error}</span>
            <button type="button" onClick={clearError} aria-label="Dismiss">
              ×
            </button>
          </Banner>
        )}
        {loading ? (
          <p style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}>
            Loading…
          </p>
        ) : (
          <Outlet />
        )}
      </Main>
    </Shell>
  );
}
