import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URLS, getCommonHeaders } from './api_constants';
import { navigationRef } from '../routes/navigation_handler';
import routes from '../routes/routes';
import { API_TAGS } from './api_tags';
import { handleApiError } from '../utils/errorHandler';

// ✅ Global error handler for 500 errors
const handleGlobalError = (error: any) => {
  console.log('🔍 Checking for 500 error:', error);

  // Check for 500 server error (HTTP status)
  if (error?.status === 500 || error?.originalStatus === 500) {
    console.log(
      '🚨 500 HTTP error detected, navigating to GlobalErrors screen',
    );
    navigateToGlobalErrors();
    return true;
  }

  // Check for 500 error in response data (when server returns 200 with error message)
  if (error?.data && error.data.Message === 'An unexpected error occurred.') {
    console.log(
      '🚨 500 server error detected in response data, navigating to GlobalErrors screen',
    );
    navigateToGlobalErrors();
    return true;
  }

  return false; // Error was not handled globally
};

// ✅ Navigate to GlobalErrors screen
const navigateToGlobalErrors = () => {
  (navigationRef.current as any)?.navigate(routes.GLOBAL_ERRORS_SCREEN, {
    issueType: 'technical',
    title: 'We are experiencing technical issues',
    subtitle:
      'Apologies for the inconvenience. Please try again after sometime',
    buttonText: 'Try Again',
    onButtonPress: () => {
      // Navigate back to the previous screen or dashboard
      navigationRef.current?.goBack();
    },
  });
};

// ✅ Custom base query with retry logic and global error handling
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

      // Check if this is a 500 error and handle it globally
      if (handleGlobalError(lastError)) {
        // If handled  , throw a special error that won't be caught by individual hooks
        throw { ...lastError, handledGlobally: true };
      }

      throw lastError;
    },
  });
};

// ✅ Base query wrapper with global error handling
const baseQueryWithErrorHandling = (baseQuery: any) => {
  return async (args: any, api: any, extraOptions: any) => {
    const result = await baseQuery(args, api, extraOptions);

    // Check for 500 errors in the result
    if (result.error && handleGlobalError(result.error)) {
      // Mark as handled globally so individual hooks don't process it
      return { ...result, error: { ...result.error, handledGlobally: true } };
    }

    // Check for 500 errors in successful responses (when server returns 200 with error message)
    if (
      result.data &&
      result.data.Message === 'An unexpected error occurred.'
    ) {
      console.log(
        '🚨 500 server error detected in successful response, converting to error',
      );
      const errorResult = {
        error: {
          status: 500,
          data: result.data,
          handledGlobally: true,
        },
      };

      // Handle the error globally
      handleGlobalError(errorResult.error);

      return errorResult;
    }

    // Handle non-500 errors with toast notifications
    if (result.error && !result.error.handledGlobally) {
      handleApiError(result.error);
    }

    return result;
  };
};

export const AGFS_COMMUNICATION_API_BASE_URL = API_BASE_URLS.AGFS_COMMUNICATION;
export const COMMUNICATION_OTP_BASE_URL = API_BASE_URLS.COMMUNICATION_OTP;
export const HUMAN_RESOURCES_EMPLOYEE_BASE_URL =
  API_BASE_URLS.HUMAN_RESOURCES_EMPLOYEE;
export const HUMAN_RESOURCES_UTILITY_BASE_URL =
  API_BASE_URLS.HUMAN_RESOURCES_UTILITY;

export const AGFS_COMMUNICATION_API = createApi({
  reducerPath: 'AGFS_COMMUNICATION_API',
  baseQuery: baseQueryWithErrorHandling(
    createBaseQueryWithRetry(AGFS_COMMUNICATION_API_BASE_URL),
  ), // ✅ Using retry logic + global error handling
  endpoints: () => ({}),
  tagTypes: [''],
});

export const COMMUNICATION_OTP_API = createApi({
  reducerPath: 'COMMUNICATION_OTP_API',
  baseQuery: baseQueryWithErrorHandling(
    createBaseQueryWithRetry(COMMUNICATION_OTP_BASE_URL),
  ), // ✅ Using retry logic + global error handling
  endpoints: () => ({}),
  tagTypes: [''],
});

export const HUMAN_RESOURCES_EMPLOYEE_API = createApi({
  reducerPath: 'HUMAN_RESOURCES_EMPLOYEE_API',
  baseQuery: baseQueryWithErrorHandling(
    createBaseQueryWithRetry(HUMAN_RESOURCES_EMPLOYEE_BASE_URL),
  ), // ✅ Using retry logic + global error handling
  endpoints: () => ({}),
  tagTypes: [
    API_TAGS.HUMAN_RESOURCES_EMPLOYEE.PROFILE_PICTURE,
    API_TAGS.HUMAN_RESOURCES_EMPLOYEE.EMPLOYEE_DETAILS,
    API_TAGS.HUMAN_RESOURCES_EMPLOYEE.EMERGENCY_CONTACTS,
  ],
});

export const HUMAN_RESOURCES_UTILITY_API = createApi({
  reducerPath: 'HUMAN_RESOURCES_UTILITY_API',
  baseQuery: baseQueryWithErrorHandling(
    createBaseQueryWithRetry(HUMAN_RESOURCES_UTILITY_BASE_URL),
  ), // ✅ Using retry logic + global error handling
  endpoints: () => ({}),
  tagTypes: [API_TAGS.HUMAN_RESOURCES_UTILITY.LOOK_UP_VALUES],
});
