import { combineReducers } from 'redux';
import authSlice from '../../features/auth/state/auth_slice';
import dashboardSlice from '../../features/dashboard/state/dashboardSlice';
import themeSlice from './themeSlice';
import languageSlice from './languageSlice';
import documentReducer from '../../features/document/state/documentState';
import common_types from '@core/types/common_types';
import {
  AGFS_COMMUNICATION_API,
  COMMUNICATION_OTP_API,
  HUMAN_RESOURCES_EMPLOYEE_API,
  HUMAN_RESOURCES_UTILITY_API,
} from '../config/api_config';

// Combine multiple reducers
const appReducer = combineReducers({
  auth: authSlice,
  dashboardSlice: dashboardSlice,
  theme: themeSlice,
  language: languageSlice,
  document: documentReducer,
  [AGFS_COMMUNICATION_API.reducerPath]: AGFS_COMMUNICATION_API.reducer,
  [COMMUNICATION_OTP_API.reducerPath]: COMMUNICATION_OTP_API.reducer,
  [HUMAN_RESOURCES_EMPLOYEE_API.reducerPath]:
    HUMAN_RESOURCES_EMPLOYEE_API.reducer,
  [HUMAN_RESOURCES_UTILITY_API.reducerPath]:
    HUMAN_RESOURCES_UTILITY_API.reducer,
});

// Define the RootState type
export type RootState = ReturnType<typeof appReducer>;

// Define the rootReducer with correct typing
const rootReducer = (
  state: RootState | undefined,
  action: { type: string },
): RootState => {
  if (action.type === common_types.CLEAR_REDUX_STATE) {
    return appReducer(undefined, action); // Reset the state when clearing
  }
  return appReducer(state, action);
};

export default rootReducer;
