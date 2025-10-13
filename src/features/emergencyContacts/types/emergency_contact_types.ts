// Legacy interface for backward compatibility
export interface EmergencyContact {
  id: string;
  firstName: string;
  lastName: string;
  country: string;
  countryCode: string;
  prefix: string;
  mobileNumber: string;
  relationshipStatus: string;
  type: 'UAE' | 'International';
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyContactFormData {
  firstName: string;
  lastName: string;
  country: string;
  countryCode: string;
  prefix: string;
  mobileNumber: string;
  relationshipStatus: string;
}

// New interface that matches API response structure
export interface EmergencyContactFromAPI {
  EmployeeNumber: string;
  BirthCountry: string;
  Country: string;
  ContactId: string;
  CreationDate: string;
  NameInfo: {
    Id: number;
    FirstName: string;
    LastName: string;
    Title: string | null;
    MiddleName: string | null;
    FullName: string | null;
    DisplayName: string | null;
  };
  PhoneInfo: Array<{
    Id: number;
    CountryCode: string;
    AreaCode: string | null;
    Number: string;
    Extension: string | null;
    IsPrimaryPhone: boolean;
  }>;
  RelationshipInfo: Array<{
    Id: number;
    Type: string;
    Status: string;
    IsEmergencyContact: boolean;
    IsPrimaryContact: boolean;
    IsStatutoryDependent: boolean;
    RelatedEmployeeId: number;
  }>;
}
