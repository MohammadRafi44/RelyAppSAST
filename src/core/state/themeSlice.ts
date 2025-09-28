import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Theme } from '../visuals/colors';

interface ThemeState {
  theme: Theme;
  systemTheme: Theme | null; // null means not detected yet
}

const initialState: ThemeState = {
  theme: 'light', // Default theme
  systemTheme: null,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    },
    setSystemTheme: (state, action: PayloadAction<Theme>) => {
      state.systemTheme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    resetTheme: (state) => {
      state.theme = 'light';
      state.systemTheme = null;
    },
  },
});

export const { setTheme, setSystemTheme, toggleTheme, resetTheme } = themeSlice.actions;
export default themeSlice.reducer;

