import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "http://localhost:8000/tickets";

const ticketsAdapter = createEntityAdapter();

const initialState = ticketsAdapter.getInitialState({
  loading: false,
  error: null,
  total: 0,
  page: 1,
  pages: 1,
  size: 10,
});

// ===== Thunks с обработкой ошибок =====

export const fetchTickets = createAsyncThunk(
  "tickets/fetchTickets",
  async (params, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_BASE, { params });
      return response.data;
    } catch (error) {
      if (error.response) {
        switch (error.response.status) {
          case 404:
            return rejectWithValue("Ресурс не найден");
          case 500:
            return rejectWithValue("Внутренняя ошибка сервера");
          default:
            return rejectWithValue(
              error.response.data?.message || "Ошибка загрузки заявок"
            );
        }
      }
      return rejectWithValue("Ошибка соединения с сервером");
    }
  }
);
export const addTicket = createAsyncThunk(
  "tickets/addTicket",
  async (newTicket, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_BASE, newTicket);
      return response.data;
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data?.message || "Ошибка создания заявки"
        );
      }
      return rejectWithValue("Ошибка соединения с сервером");
    }
  }
);

export const updateTicketStatus = createAsyncThunk(
  "tickets/updateTicketStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`${API_BASE}/${id}/status`, {
        status,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data?.message || "Ошибка обновления статуса"
        );
      }
      return rejectWithValue("Ошибка соединения с сервером");
    }
  }
);

export const deleteTicket = createAsyncThunk(
  "tickets/deleteTicket",
  async (id, { getState, rejectWithValue }) => {
    const { auth } = getState();
    if (!auth.isAuthenticated) {
      return rejectWithValue("Не авторизован");
    }
    try {
      await axios.delete(`${API_BASE}/${id}`, {
        data: { username: auth.user?.username, password: auth.user?.password },
      });
      return id;
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data?.message || "Ошибка удаления заявки"
        );
      }
      return rejectWithValue("Ошибка соединения с сервером");
    }
  }
);

export const updateTicket = createAsyncThunk(
  "tickets/updateTicket",
  async ({ id, title, description, priority }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`${API_BASE}/${id}`, {
        title,
        description,
        priority,
      });
      return response.data; // обновлённый объект заявки
    } catch (error) {
      if (error.response) {
        return rejectWithValue(
          error.response.data?.detail || "Ошибка обновления заявки"
        );
      }
      return rejectWithValue("Ошибка соединения с сервером");
    }
  }
);
// ===== Слайс =====

const ticketsSlice = createSlice({
  name: "tickets",
  initialState,
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSize: (state, action) => {
      state.size = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchTickets
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false;
        const { items, total, page, size, pages } = action.payload;
        ticketsAdapter.setAll(state, items);
        state.total = total;
        state.page = page;
        state.size = size;
        state.pages = pages;
        state.error = null;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Неизвестная ошибка";
      })

      // addTicket
      .addCase(addTicket.pending, (state) => {
        state.error = null;
      })
      .addCase(addTicket.fulfilled, (state, action) => {
        ticketsAdapter.addOne(state, action.payload);
        state.total += 1;
        // Перемещаем новый тикет в начало
        const newId = action.payload.id;
        const ids = state.ids;
        const index = ids.indexOf(newId);
        if (index > 0) {
          ids.splice(index, 1);
          ids.unshift(newId);
        }
      })
      .addCase(addTicket.rejected, (state, action) => {
        state.error = action.payload || "Ошибка создания заявки";
      })

      // updateTicketStatus
      .addCase(updateTicketStatus.pending, (state) => {
        state.error = null;
      })
      .addCase(updateTicketStatus.fulfilled, (state, action) => {
        ticketsAdapter.updateOne(state, {
          id: action.payload.id,
          changes: action.payload,
        });
      })
      .addCase(updateTicketStatus.rejected, (state, action) => {
        state.error = action.payload || "Ошибка обновления статуса";
      })

      // deleteTicket
      .addCase(deleteTicket.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteTicket.fulfilled, (state, action) => {
        ticketsAdapter.removeOne(state, action.payload);
        state.total -= 1;
      })
      .addCase(deleteTicket.rejected, (state, action) => {
        state.error = action.payload || "Ошибка удаления заявки";
      })
      .addCase(updateTicket.pending, (state) => {
        state.error = null;
      })
      .addCase(updateTicket.fulfilled, (state, action) => {
        // обновляем заявку в адаптере (полная замена)
        ticketsAdapter.updateOne(state, {
          id: action.payload.id,
          changes: action.payload,
        });
      })
      .addCase(updateTicket.rejected, (state, action) => {
        state.error = action.payload || "Ошибка обновления заявки";
      });
  },
});

export const { setPage, setSize, clearError } = ticketsSlice.actions;

// Селекторы
export const {
  selectAll: selectAllTickets,
  selectById: selectTicketById,
  selectIds: selectTicketIds,
} = ticketsAdapter.getSelectors((state) => state.tickets);

export default ticketsSlice.reducer;
