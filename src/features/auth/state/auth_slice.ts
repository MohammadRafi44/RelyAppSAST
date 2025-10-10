import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EmployeeDetailData } from '../../profile/types/api_types';

interface UserState {
  employeeId: string | null;
  name: string | null;
  profileImage: string;
  isLoggedIn: boolean;
  employeeDetails: EmployeeDetailData | null;
  employeeDetailsLoading: boolean;
  employeeDetailsError: string | null;
  permissions: {
    notifications: boolean;
    location: boolean;
    biometric: boolean;
  };
}

const initialState: UserState = {
  employeeId: null,
  name: null,
  profileImage: '',
  isLoggedIn: false,
  employeeDetails: null,
  employeeDetailsLoading: false,
  employeeDetailsError: null,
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
    setProfilePicture: (state, action: PayloadAction<string>) => {
      state.profileImage = action.payload;
    },
    setEmployeeDetails: (state, action: PayloadAction<EmployeeDetailData>) => {
      state.employeeDetails = action.payload;
      state.employeeDetailsError = null;
    },
    setEmployeeDetailsLoading: (state, action: PayloadAction<boolean>) => {
      state.employeeDetailsLoading = action.payload;
      if (action.payload) {
        state.employeeDetailsError = null;
      }
    },
    setEmployeeDetailsError: (state, action: PayloadAction<string>) => {
      state.employeeDetailsError = action.payload;
      state.employeeDetailsLoading = false;
    },
    clearEmployeeDetails: (state) => {
      state.employeeDetails = null;
      state.employeeDetailsError = null;
      state.employeeDetailsLoading = false;
    },
  },
});

export const { 
  updatePermissions, 
  setIsLoggedIn, 
  setProfilePicture,
  setEmployeeDetails,
  setEmployeeDetailsLoading,
  setEmployeeDetailsError,
  clearEmployeeDetails
} = authSlice.actions;

export default authSlice.reducer;
