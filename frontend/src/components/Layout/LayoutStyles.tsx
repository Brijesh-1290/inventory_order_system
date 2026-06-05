import styled from "styled-components";

export const Shell = styled.div`
  min-height: 100vh;
  background: linear-gradient(160deg, #0f172a 0%, #1e293b 45%, #0f172a 100%);
  color: #e2e8f0;
  font-family: "DM Sans", system-ui, sans-serif;
`;

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
  backdrop-filter: blur(8px);
`;

export const Brand = styled.div`
  h1 {
    margin: 0;
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  p {
    margin: 0.15rem 0 0;
    font-size: 0.85rem;
    color: #94a3b8;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  a {
    padding: 0.5rem 0.9rem;
    border-radius: 8px;
    text-decoration: none;
    color: #cbd5e1;
    font-size: 0.9rem;
    font-weight: 500;
    transition: background 0.15s, color 0.15s;

    &:hover {
      background: rgba(148, 163, 184, 0.15);
      color: #f8fafc;
    }

    &.active {
      background: #38bdf8;
      color: #0f172a;
    }
  }
`;

export const Main = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.5rem;
`;

export const Banner = styled.div`
  margin-bottom: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  background: rgba(248, 113, 113, 0.15);
  border: 1px solid rgba(248, 113, 113, 0.35);
  color: #fecaca;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;

  button {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
    font-size: 1.1rem;
  }
`;
