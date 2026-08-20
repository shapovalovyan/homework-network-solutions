import { createSlice } from "@reduxjs/toolkit";

const getInitialTheme = () => {
  // Проверяем localStorage
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return "light";
};

const themeSlice = createSlice({
  name: "@@theme",
  initialState: getInitialTheme(),
  reducers: {
    setTheme: (state, action) => {
      const newTheme = action.payload;
      localStorage.setItem("theme", newTheme);
      return newTheme;
    },
  },
});

export const { setTheme } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
