import { configureStore } from "@reduxjs/toolkit";
import todoDetailsSlice from "./features/ticketDetails/ticketDetailsSlice";
import ticketsReducer from "./features/ticketList/ticketsSlice";
import authReducer from "./features/auth/authSlice";
import { themeReducer } from "./features/theme/themeSlice";

const store = configureStore({
  reducer: {
    theme: themeReducer,
    tickets: ticketsReducer,
    todoDetails: todoDetailsSlice,
    auth: authReducer,
  },
});

export default store;
