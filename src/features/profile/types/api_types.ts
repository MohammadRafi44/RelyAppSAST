/**
 * Profile API Types
 *
 * Type definitions for profile-related API responses and requests.
 */

// Profile Picture API Response
export interface ProfilePictureResponse {
  Message: string;
  Data: {
    Id: number;
    Name: string;
    Content: string; // Base64 encoded image
  };
  ErrorDetails: any;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

// Profile Picture API Request
export interface ProfilePictureRequest {
  employeeNumber: string;
}

// Profile Picture Hook Props
export interface UseProfilePictureProps {
  employeeNumber: string;
  enabled?: boolean;
}

// Profile Picture Hook Return
export interface UseProfilePictureReturn {
  profilePictureUri: string | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

// Update Profile Picture API Request
export interface UpdateProfilePictureRequest {
  employeeNumber: string;
  photoId: string;
  name: string;
  content: string; // Base64 encoded image
}

// Update Profile Picture API Response
export interface UpdateProfilePictureResponse {
  Message: string;
  Data: any;
  ErrorDetails: any;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}
