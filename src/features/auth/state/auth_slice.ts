import { createSlice, PayloadAction } from '@reduxjs/toolkit';
interface UserState {
  employeeId: string | null;
  name: string | null;
  profileImage: string | null;
  isLoggedIn: boolean;
  permissions: {
    notifications: boolean;
    location: boolean;
    biometric: boolean;
  };
}

const initialState = {
  employeeId: null,
  name: null,
  profileImage: null,
  isLoggedIn: false,
  permissions: {
    notifications: false,
    location: false,
    biometric: false,
  },
};

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {
    updatePermissions: (
      state,
      action: PayloadAction<Partial<UserState['permissions']>>,
    ) => {
      state.permissions = { ...state.permissions, ...action.payload };
    },
    setIsLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const { updatePermissions, setIsLoggedIn } = authSlice.actions;

export default authSlice.reducer;
