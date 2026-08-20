// src/components/Header.jsx
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import NavMenuLink from "../UI/NavLinkMenu";
import logo from "../assets/images/logo.svg";
import { ThemeSwitcher } from "../features/theme/ThemeSwitcher";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  return (
    <header className="flex items-center justify-between px-5 py-4 bg-[var(--colors-ui-base)] text-[var(--colors-text)] shadow-[var(--shadow)] transition-colors duration-200">
      {/* Логотип слева */}
      <Link to="/" className="flex-shrink-0">
        <img className="h-8" src={logo} alt="Logo" />
      </Link>
      <span className="flex-1 text-sm font-medium text-center text-slate-900 dark:text-slate-400">
        📋 Решение тестового задания для ООО «Сетевые Решения»
      </span>
      {/* Навигация и переключатель темы справа */}
      <div className="flex items-center gap-6">
        <nav>
          <ul className="flex items-center gap-6">
            <li>
              <NavMenuLink to="/">Home</NavMenuLink>
            </li>
            {isAuthenticated && (
              <li>
                <NavMenuLink to="/stats">Статистика</NavMenuLink>
              </li>
            )}
            {isAuthenticated ? (
              <li>
                <button
                  onClick={handleLogout}
                  className="text-[var(--colors-text)] hover:opacity-70 transition-opacity"
                >
                  Выйти
                </button>
              </li>
            ) : (
              <li>
                <NavMenuLink to="/auth">Вход</NavMenuLink>
              </li>
            )}
          </ul>
        </nav>
        <ThemeSwitcher />
      </div>
    </header>
  );
}

export default Header;
