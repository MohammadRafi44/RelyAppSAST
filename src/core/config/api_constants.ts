/**
 * API Constants
 *
 * Centralized configuration for API keys and constants.
 */

// Subscription key for Al Ghurair APIs

// Common headers for all API calls
export const getCommonHeaders = () => ({
  'Content-Type': 'application/json',
  Accept: 'application/json',
});

// Base URLs for different API services
export const API_BASE_URLS = {
  AGFS_COMMUNICATION: 'https://api-uat.al-ghurair.com/agfs/communication/v1',
  COMMUNICATION_OTP: 'https://api-uat.al-ghurair.com/communication/otp/v1',
  HUMAN_RESOURCES_EMPLOYEE: 'https://api-uat.al-ghurair.com/humanresource/employee/v1',
  HUMAN_RESOURCES_UTILITY: 'https://api-uat.al-ghurair.com/humanresource/utility/v1',
} as const;
