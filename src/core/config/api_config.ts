import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const AGFS_COMMUNICATION_API_BASE_URL = "https://api-uat.al-ghurair.com/agfs/communication/v1";
export const COMMUNICATION_OTP_BASE_URL = "https://api-uat.al-ghurair.com/communication/otp/v1";


export const AGFS_COMMUNICATION_API = createApi({
  reducerPath: 'AGFS_COMMUNICATION_API',
  baseQuery: fetchBaseQuery({
    baseUrl: AGFS_COMMUNICATION_API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const modifiedHeaders = new Headers(headers);
      // If we have a token set in state, let's assume that we should be passing it.
        modifiedHeaders.set('x-access-token', 'token');
      return modifiedHeaders;
    },
    timeout: 10000,
  }),
  endpoints: () => ({}),
  tagTypes:['']
});


export const COMMUNICATION_OTP_API = createApi({
  reducerPath: 'COMMUNICATION_OTP_API',
  baseQuery: fetchBaseQuery({
    baseUrl: COMMUNICATION_OTP_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const modifiedHeaders = new Headers(headers);
      // If we have a token set in state, let's assume that we should be passing it.
        modifiedHeaders.set('x-access-token', 'token');
      return modifiedHeaders;
    },
    timeout: 10000,
  }),
  endpoints: () => ({}),
  tagTypes:['']
});




