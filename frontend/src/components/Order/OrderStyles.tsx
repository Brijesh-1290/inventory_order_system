import styled from "styled-components";

import { DangerButton as BaseDangerButton } from "../Product/ProductStyles";

export { Panel, FormGrid, DangerButton } from "../Product/ProductStyles";

export const OrderCard = styled.article`
  padding: 1rem;
  margin-bottom: 0.75rem;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.12);

  header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
  }

  ul {
    margin: 0;
    padding-left: 1.1rem;
    color: #cbd5e1;
    font-size: 0.85rem;
  }
`;

const fieldStyles = `
  padding: 0.55rem 0.65rem;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: #0f172a;
  color: #f1f5f9;
  font-size: 0.9rem;
  width: 100%;
`;

export const FieldLabel = styled.label`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.8rem;
  color: #94a3b8;
`;

export const StyledSelect = styled.select`
  ${fieldStyles}
  padding-right: 2.25rem;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394a3b8' d='M2.5 4.5 6 8l3.5-3.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-color: #0f172a;
  cursor: pointer;
`;

export const QuantityField = styled(FieldLabel)`
  width: fit-content;
  max-width: 5rem;
`;

export const QuantityInput = styled.input`
  ${fieldStyles}
  width: 4.5rem;
  max-width: 4.5rem;
  padding: 0.5rem 0.45rem;
  text-align: center;
`;

export const LineRow = styled.div<{ $showRemove?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $showRemove }) =>
    $showRemove ? "minmax(0, 2fr) auto auto" : "minmax(0, 2fr) auto"};
  column-gap: 0.75rem;
  row-gap: 0.5rem;
  margin-bottom: 0.75rem;
  align-items: end;

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

export const RemoveLineButton = styled(BaseDangerButton)`
  margin-left: 0.5rem;
  white-space: nowrap;
  align-self: end;
`;

export const FormActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.25rem;
`;

export const AddItemButton = styled.button`
  padding: 0.55rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(56, 189, 248, 0.45);
  background: rgba(56, 189, 248, 0.08);
  color: #7dd3fc;
  font-size: 0.88rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: rgba(56, 189, 248, 0.16);
  }
`;

export const PrimaryButton = styled.button`
  padding: 0.6rem 1.25rem;
  border: none;
  border-radius: 8px;
  background: #34d399;
  color: #064e3b;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
