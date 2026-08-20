import { IoMoon, IoMoonOutline } from "react-icons/io5";
import { useTheme } from "./useTheme";

export const ThemeSwitcher = () => {
  const [theme, toggleTheme] = useTheme();

  return (
    <div
      onClick={toggleTheme}
      className="flex items-center gap-3 text-sm text-gray-800 capitalize transition-colors cursor-pointer dark:text-gray-200"
    >
      {theme === "light" ? (
        <IoMoonOutline size="14px" />
      ) : (
        <IoMoon size="14px" />
      )}
      <span>{theme} Theme</span>
    </div>
  );
};
