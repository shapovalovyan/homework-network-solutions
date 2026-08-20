// src/features/ticketList/PrioritySelect.jsx
import { Select } from "./Select";

const PRIORITY_OPTIONS = [
  { value: "high", label: "Высокий" },
  { value: "normal", label: "Средний" },
  { value: "low", label: "Низкий" },
];

export const PrioritySelect = ({
  value,
  onChange,
  disabled = false,
  className = "",
}) => {
  return (
    <Select
      value={value}
      onChange={onChange}
      options={PRIORITY_OPTIONS}
      disabled={disabled}
      className={className}
    />
  );
};
