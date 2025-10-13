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
  employeeUniqueId: string;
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
  employeeUniqueId: string;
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






// Employee Details API Request
export interface EmployeeDetailsRequest {
  employeeNumber: string;
  details?: string[]; // Optional list of detail fields to include
}

// Employee Details API Response
export interface EmployeeDetailsResponse {
  Message: string;
  Data: EmployeeDetailData;
  ErrorDetails: any;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

// Employee Detail Data Structure
export interface EmployeeDetailData {
  EmployeeId: number;
  EmployeeNumber: string;
  PassportNumber: string;
  EmiratesID: string;
  BloodGroup: string;
  BirthDate: string;
  JoiningDate: string;
  BirthCountry: string;
  EmployeeUniqueId: string;
  NameInfo: NameInfo;
  PhoneInfo: PhoneInfo[];
  Emails: EmailInfo[];
  Addresses: AddressInfo[];
  WorkRelationshipInfo: WorkRelationshipInfo[];
}

// Name Information
export interface NameInfo {
  Id: number;
  FirstName: string;
  LastName: string;
  MiddleName: string | null;
  Title: string;
}

// Phone Information
export interface PhoneInfo {
  Id: number;
  PhoneNumber: string;
  PhoneType: string;
  IsPrimary: boolean;
}

// Email Information
export interface EmailInfo {
  Id: number;
  EmailAddress: string;
  EmailType: string;
  IsPrimary: boolean;
}

// Address Information
export interface AddressInfo {
  Id: number;
  AddressType: string;
  AddressLine1: string;
  AddressLine2: string;
  City: string;
  State: string;
  Country: string;
  PostalCode: string;
  IsPrimary: boolean;
}

// Work Relationship Information
export interface WorkRelationshipInfo {
  Assignments: AssignmentInfo[];
}

// Assignment Information
export interface AssignmentInfo {
  Id: number;
  PositionNumber: string;
  PositionType: string;
  PositionName: string;
}



