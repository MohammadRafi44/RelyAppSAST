import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './root_reducer';
import FileSystemStorage from 'redux-persist-filesystem-storage';
import { setupListeners } from '@reduxjs/toolkit/query';
import { persistReducer, persistStore } from 'redux-persist';
import {
  AGFS_COMMUNICATION_API,
  COMMUNICATION_OTP_API,
  HUMAN_RESOURCES_EMPLOYEE_API,
} from '@core/config/api_config';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './root_reducer';

const persistConfig = {
  key: 'root',
  storage: FileSystemStorage,
  blacklist: [''],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(
      AGFS_COMMUNICATION_API.middleware,
      COMMUNICATION_OTP_API.middleware,
      HUMAN_RESOURCES_EMPLOYEE_API.middleware,
    ),
});

setupListeners(store.dispatch);
export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
