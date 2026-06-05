import styled from "styled-components";

export const Panel = styled.section`
  background: rgba(30, 41, 59, 0.7);
  border: 1px solid rgba(148, 163, 184, 0.15);
  border-radius: 12px;
  padding: 1.25rem;
`;

export const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.25rem;

  label {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.8rem;
    color: #94a3b8;
  }

  input {
    padding: 0.55rem 0.65rem;
    border-radius: 8px;
    border: 1px solid rgba(148, 163, 184, 0.25);
    background: #0f172a;
    color: #f1f5f9;
    font-size: 0.9rem;
  }

  button[type="submit"] {
    align-self: end;
    padding: 0.6rem 1rem;
    border: none;
    border-radius: 8px;
    background: #38bdf8;
    color: #0f172a;
    font-weight: 600;
    cursor: pointer;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;

  th,
  td {
    text-align: left;
    padding: 0.65rem 0.5rem;
    border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  }

  th {
    color: #94a3b8;
    font-weight: 500;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  tr:last-child td {
    border-bottom: none;
  }
`;

export const DangerButton = styled.button`
  padding: 0.35rem 0.6rem;
  border-radius: 6px;
  border: 1px solid rgba(248, 113, 113, 0.4);
  background: transparent;
  color: #fca5a5;
  font-size: 0.8rem;
  cursor: pointer;

  &:hover {
    background: rgba(248, 113, 113, 0.12);
  }
`;

export const StockBadge = styled.span<{ $low?: boolean }>`
  display: inline-block;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${({ $low }) => ($low ? "rgba(251, 191, 36, 0.2)" : "rgba(52, 211, 153, 0.2)")};
  color: ${({ $low }) => ($low ? "#fcd34d" : "#6ee7b7")};
`;
