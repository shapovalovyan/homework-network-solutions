import { Select } from "./Select";

const STATUS_OPTIONS = [
  { value: "new", label: "Новая" },
  { value: "in_progress", label: "В работу" },
  { value: "done", label: "Завершить" },
];

export const StatusSelect = ({
  value,
  onChange,
  disabled = false,
  className = "",
}) => {
  return (
    <Select
      value={value}
      onChange={onChange}
      options={STATUS_OPTIONS}
      disabled={disabled}
      className={className}
    />
  );
};
