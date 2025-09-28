import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
export const API_BASE_URL = "http://localhost.com/";

export const Api = createApi({
  reducerPath: 'FetchDataApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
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
