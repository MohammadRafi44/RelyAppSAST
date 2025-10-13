import { showToast } from './toastService';

/**
 * Centralized error handling utility for API responses
 * Provides consistent error handling and toast notifications across the app
 */

export interface ApiError {
  status?: number;
  data?: any;
  message?: string;
  handledGlobally?: boolean;
}

/**
 * Handles API errors with appropriate toast notifications
 * @param error - The error object from API response
 * @param customMessage - Optional custom error message to override default handling
 */
export const handleApiError = (
  error: ApiError,
  customMessage?: string,
): void => {
  console.log('🔍 Handling API error:', error);

  // Skip if error was already handled globally
  if (error?.handledGlobally) {
    return;
  }

  // Use custom message if provided
  if (customMessage) {
    showToast('error', customMessage);
    return;
  }

  // Handle different error types with appropriate toast messages
  if (error?.data) {
    // Handle structured error responses
    if (
      error.data.ErrorDetails &&
      error.data.ErrorDetails.Errors &&
      error.data.ErrorDetails.Errors.length > 0
    ) {
      const firstError = error.data.ErrorDetails.Errors[0];
      showToast('error', firstError.StepError || 'An error occurred');
      return;
    }

    // Handle simple error messages
    if (error.data.Message) {
      showToast('error', error.data.Message);
      return;
    }

    // Handle error details
    if (error.data.error) {
      showToast('error', error.data.error);
      return;
    }
  }

  // Handle HTTP status errors
  if (error?.status) {
    switch (error.status) {
      case 400:
        showToast('error', 'Invalid request. Please check your input.');
        break;
      case 401:
        showToast('error', 'Authentication failed. Please login again.');
        break;
      case 403:
        showToast(
          'error',
          "Access denied. You don't have permission for this action.",
        );
        break;
      case 404:
        showToast('error', 'Resource not found.');
        break;
      case 422:
        showToast('error', 'Validation error. Please check your input.');
        break;
      case 429:
        showToast('error', 'Too many requests. Please try again later.');
        break;
      default:
        if (error.status >= 400 && error.status < 500) {
          showToast('error', 'Request failed. Please try again.');
        } else if (error.status >= 500) {
          showToast('error', 'Server error. Please try again later.');
        }
    }
    return;
  }

  // Handle network errors
  if (error?.message) {
    if (error.message.includes('timeout')) {
      showToast(
        'error',
        'Request timeout. Please check your connection and try again.',
      );
    } else if (error.message.includes('network')) {
      showToast('error', 'Network error. Please check your connection.');
    } else {
      showToast('error', 'An unexpected error occurred. Please try again.');
    }
    return;
  }

  // Fallback error message
  showToast('error', 'An error occurred. Please try again.');
};

/**
 * Handles success responses with toast notifications
 * @param message - Success message to display
 * @param type - Type of success toast (default: 'success')
 */
export const handleApiSuccess = (
  message: string,
  type: 'success' | 'info' = 'success',
): void => {
  showToast(type, message);
};

/**
 * Wrapper for API calls with automatic error handling
 * @param apiCall - The API call function
 * @param successMessage - Optional success message
 * @param errorMessage - Optional custom error message
 */
export const withErrorHandling = async <T>(
  apiCall: () => Promise<T>,
  successMessage?: string,
  errorMessage?: string,
): Promise<T | null> => {
  try {
    const result = await apiCall();
    if (successMessage) {
      handleApiSuccess(successMessage);
    }
    return result;
  } catch (error: any) {
    if (errorMessage) {
      handleApiError(error, errorMessage);
    } else {
      handleApiError(error);
    }
    return null;
  }
};
