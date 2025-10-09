import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URLS, getCommonHeaders } from './api_constants';
import { API_TAGS } from './api_tags';

// ✅ Custom base query with retry logic
const createBaseQueryWithRetry = (baseUrl: string) => {
  return fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers, { getState: _getState }) => {
      const modifiedHeaders = new Headers(headers);
      const commonHeaders = getCommonHeaders();

      // Set common headers for API access
      Object.entries(commonHeaders).forEach(([key, value]) => {
        modifiedHeaders.set(key, value);
      });

      return modifiedHeaders;
    },
    timeout: 30000, // ✅ 30 seconds timeout
    // ✅ Retry configuration
    fetchFn: async (...args) => {
      const maxRetries = 3;
      let lastError: any;

      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          console.log(`🔄 API attempt ${attempt}/${maxRetries}`);
          const response = await fetch(...args);

          if (response.ok) {
            console.log(`✅ API success on attempt ${attempt}`);
            return response;
          }

          // If not ok but not a network error, don't retry
          if (response.status >= 400 && response.status < 500) {
            console.log(`❌ Client error (${response.status}), not retrying`);
            return response;
          }

          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        } catch (error: any) {
          lastError = error;
          console.log(`❌ API attempt ${attempt} failed:`, error.message);

          // Don't retry on the last attempt
          if (attempt === maxRetries) {
            break;
          }

          // Wait before retry (exponential backoff)
          const delay = Math.min(1000 * Math.pow(2, attempt - 1), 5000);
          console.log(`⏳ Waiting ${delay}ms before retry...`);
          await new Promise<void>(resolve => setTimeout(resolve, delay));
        }
      }

      console.log(`❌ All ${maxRetries} attempts failed`);
      throw lastError;
    },
  });
};

export const AGFS_COMMUNICATION_API_BASE_URL = API_BASE_URLS.AGFS_COMMUNICATION;
export const COMMUNICATION_OTP_BASE_URL = API_BASE_URLS.COMMUNICATION_OTP;
export const HUMAN_RESOURCES_BASE_URL = API_BASE_URLS.HUMAN_RESOURCES;

export const AGFS_COMMUNICATION_API = createApi({
  reducerPath: 'AGFS_COMMUNICATION_API',
  baseQuery: createBaseQueryWithRetry(AGFS_COMMUNICATION_API_BASE_URL), // ✅ Using retry logic
  endpoints: () => ({}),
  tagTypes: [''],
});

export const COMMUNICATION_OTP_API = createApi({
  reducerPath: 'COMMUNICATION_OTP_API',
  baseQuery: createBaseQueryWithRetry(COMMUNICATION_OTP_BASE_URL), // ✅ Using retry logic
  endpoints: () => ({}),
  tagTypes: [''],
});

export const HUMAN_RESOURCES_API = createApi({
  reducerPath: 'HUMAN_RESOURCES_API',
  baseQuery: createBaseQueryWithRetry(HUMAN_RESOURCES_BASE_URL), // ✅ Using retry logic
  endpoints: () => ({}),
  tagTypes: [API_TAGS.HUMAN_RESOURCES.PROFILE_PICTURE],
});
