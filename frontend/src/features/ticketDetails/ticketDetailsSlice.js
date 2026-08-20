import { createSlice } from "@reduxjs/toolkit";

const todoDetailsSlice = createSlice({
  name: "todoDetails",
  initialState: {
    selectedId: null,
  },
  reducers: {
    selectTicket: (state, action) => {
      state.selectedId = action.payload;
    },
    clearSelected: (state) => {
      state.selectedId = null;
    },
  },
});

export const { selectTicket, clearSelected } = todoDetailsSlice.actions;
export default todoDetailsSlice.reducer;
