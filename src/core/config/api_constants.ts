/**
 * API Constants
 *
 * Centralized configuration for API keys and constants.
 */

// Subscription key for Al Ghurair APIs
export const API_SUBSCRIPTION_KEY = 'a921c07c86994e3c8d904d32f2017ae6';

// Common headers for all API calls
export const getCommonHeaders = () => ({
  'Ocp-Apim-Subscription-Key': API_SUBSCRIPTION_KEY,
  'Content-Type': 'application/json',
  Accept: 'application/json',
});

// Base URLs for different API services
export const API_BASE_URLS = {
  AGFS_COMMUNICATION: 'https://api-uat.al-ghurair.com/agfs/communication/v1',
  COMMUNICATION_OTP: 'https://api-uat.al-ghurair.com/communication/otp/v1',
  HUMAN_RESOURCES: 'https://api-uat.al-ghurair.com/humanresource/employee/v1',
} as const;
