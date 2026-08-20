import React from "react";

export const Select = ({
  value,
  onChange,
  options,
  disabled = false,
  className = "",
  placeholder = "",
}) => {
  return (
    <select
      className={`px-2 py-1 text-xs bg-[var(--colors-input-bg)] text-[var(--colors-text)] border border-[var(--colors-border)] rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors duration-200 ${className}`}
      value={value}
      onChange={onChange}
      disabled={disabled}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
