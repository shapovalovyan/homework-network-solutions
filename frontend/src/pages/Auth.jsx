// src/pages/Auth.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearError } from "../features/auth/authSlice";
import Button from "../UI/Button";

function Auth() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error, statusCode } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ username, password }));
  };

  // Функция для получения цвета ошибки в зависимости от статуса
  const getErrorColor = (code) => {
    if (code === 401 || code === 403) return "text-red-600";
    if (code === 429) return "text-yellow-600";
    if (code >= 500) return "text-red-700";
    return "text-red-500";
  };

  // Функция для получения иконки/эмодзи в зависимости от статуса
  const getErrorEmoji = (code) => {
    if (code === 401) return "🔒";
    if (code === 403) return "🚫";
    if (code === 429) return "⏳";
    if (code >= 500) return "🔧";
    if (code === 0) return "📡";
    return "⚠️";
  };

  return (
    <div className="max-w-md p-5 py-16 mx-auto">
      <h1 className="mb-6 text-2xl font-bold text-center">Авторизация</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <h2 className="text-lg font-semibold">Введите ваши данные:</h2>
        <div className="flex flex-col">
          <input
            className="p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 peer"
            id="username"
            type="text"
            placeholder="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label
            className="text-sm text-gray-500 peer-placeholder-shown:text-gray-400 peer-focus:text-blue-500"
            htmlFor="username"
          >
            Логин
          </label>
        </div>
        <div className="flex flex-col">
          <input
            className="p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 peer"
            id="password"
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label
            className="text-sm text-gray-500 peer-placeholder-shown:text-gray-400 peer-focus:text-blue-500"
            htmlFor="password"
          >
            Пароль
          </label>
        </div>
        {error && (
          <div
            className={`flex items-center gap-2 text-sm ${getErrorColor(
              statusCode
            )}`}
          >
            <span>{getErrorEmoji(statusCode)}</span>
            <span>{error}</span>
            {statusCode && (
              <span className="text-xs opacity-70">
                (Код ошибки: {statusCode})
              </span>
            )}
          </div>
        )}
        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Вход..." : "Войти"}
        </Button>
      </form>
    </div>
  );
}

export default Auth;
