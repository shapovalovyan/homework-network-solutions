// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const loginUser = createAsyncThunk(
  "@@auth/loginUser",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post("/auth/login", {
        username,
        password,
      });
      return response.data;
    } catch (error) {
      // Если ошибка от сервера с полем message
      if (error.response) {
        // Сервер ответил, но с ошибкой
        const status = error.response.status;
        const data = error.response.data;

        // Обрабатываем разные статусы
        switch (status) {
          case 400:
            return rejectWithValue({
              status: 400,
              message: data.message || "Некорректные данные запроса",
            });
          case 401:
            return rejectWithValue({
              status: 401,
              message: data.message || "Неверное имя пользователя или пароль",
            });
          case 403:
            return rejectWithValue({
              status: 403,
              message: data.message || "Доступ запрещён",
            });
          case 404:
            return rejectWithValue({
              status: 404,
              message: data.message || "Пользователь не найден",
            });
          case 422:
            return rejectWithValue({
              status: 422,
              message: data.message || "Ошибка валидации данных",
            });
          case 429:
            return rejectWithValue({
              status: 429,
              message:
                data.message || "Слишком много попыток, попробуйте позже",
            });
          case 500:
            return rejectWithValue({
              status: 500,
              message:
                data.message || "Внутренняя ошибка сервера, попробуйте позже",
            });
          default:
            return rejectWithValue({
              status,
              message: data.message || `Ошибка сервера (${status})`,
            });
        }
      }

      // Если сервер не ответил (сетевая ошибка)
      if (error.request) {
        return rejectWithValue({
          status: 0,
          message: "Нет ответа от сервера. Проверьте подключение к интернету.",
        });
      }

      // Любые другие ошибки
      return rejectWithValue({
        status: -1,
        message: error.message || "Неизвестная ошибка",
      });
    }
  }
);

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  statusCode: null, // для дополнительной информации о статусе
};

const authSlice = createSlice({
  name: "@@auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.loading = false;
      state.statusCode = null;
    },
    clearError: (state) => {
      state.error = null;
      state.statusCode = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.statusCode = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.error = null;
        state.statusCode = null;
        state.user = {
          username: action.payload.username || action.payload.user?.username,
        };
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Ошибка входа";
        state.statusCode = action.payload?.status || null;
        state.isAuthenticated = false;
        state.user = null;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
