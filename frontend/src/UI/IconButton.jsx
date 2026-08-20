import React from "react";

const IconButton = ({
  onClick,
  children,
  disabled = false,
  className = "",
  variant = "default",
}) => {
  const baseStyles =
    "p-1 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variantStyles = {
    default:
      "text-gray-500 hover:text-gray-700 hover:bg-gray-100 focus:ring-gray-400",
    danger:
      "text-red-500 hover:text-red-700 hover:bg-red-50 focus:ring-red-500",
    primary:
      "text-blue-500 hover:text-blue-700 hover:bg-blue-50 focus:ring-blue-500",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default IconButton;
