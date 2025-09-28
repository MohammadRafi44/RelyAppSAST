import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SupportedLanguage = 'en' | 'ar';

interface LanguageState {
  language: SupportedLanguage;
  isRTL: boolean;
}

const initialState: LanguageState = {
  language: 'en',
  isRTL: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.language = action.payload;
      state.isRTL = action.payload === 'ar';
    },
    toggleLanguage: (state) => {
      const newLanguage = state.language === 'en' ? 'ar' : 'en';
      state.language = newLanguage;
      state.isRTL = newLanguage === 'ar';
    },
    resetLanguage: (state) => {
      state.language = 'en';
      state.isRTL = false;
    },
  },
});

export const { setLanguage, toggleLanguage, resetLanguage } = languageSlice.actions;
export default languageSlice.reducer;

