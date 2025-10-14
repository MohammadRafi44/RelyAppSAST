import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EmployeeDetailData } from '../../profile/types/api_types';
import { EmergencyContactsData } from '../../emergencyContacts/types/api_types';

interface UserState {
  employeeId: string | null;
  name: string | null;
  profileImage: string;
  isLoggedIn: boolean;
  employeeDetails: EmployeeDetailData | null;
  emergencyContacts: EmergencyContactsData | null;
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
  emergencyContacts: null,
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
    },
    setEmergencyContacts: (state, action: PayloadAction<EmergencyContactsData>) => {
      state.emergencyContacts = action.payload;
    },
    clearEmployeeDetails: (state) => {
      state.employeeDetails = null;
    },
    clearEmergencyContacts: (state) => {
      state.emergencyContacts = null;
    },
    logout: (state) => {
      // Reset all auth state to initial values
      // state.employeeId = null;
      // state.name = null;
      // state.profileImage = '';
      state.isLoggedIn = false;
      // state.employeeDetails = null;
      state.emergencyContacts = null;
      state.permissions = {
        notifications: false,
        location: false,
        biometric: false,
      };
    },
  },
});

export const { 
  updatePermissions, 
  setIsLoggedIn, 
  setProfilePicture,
  setEmployeeDetails,
  setEmergencyContacts,
  clearEmployeeDetails,
  clearEmergencyContacts,
  logout
} = authSlice.actions;

export default authSlice.reducer;
