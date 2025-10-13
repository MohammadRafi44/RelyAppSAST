// API Request Types
export interface EmergencyContactsRequest {
  employeeNumber: string;
  details?: string[];
}

// API Response Types
export interface EmergencyContactsResponse {
  Message: string;
  Data: EmergencyContactsData;
  ErrorDetails: ErrorDetails | null;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

export interface EmergencyContactsData {
  EmergencyContacts: EmergencyContactData[];
  TotalCount: number;
}

export interface EmergencyContactData {
  EmployeeNumber: string;
  BirthCountry: string;
  Country: string;
  ContactId: string;
  CreationDate: string;
  NameInfo: NameInfo;
  PhoneInfo: PhoneInfo[];
  RelationshipInfo: RelationshipInfo[];
}

export interface NameInfo {
  Id: number;
  FirstName: string;
  LastName: string;
  Title: string | null;
  MiddleName: string | null;
  FullName: string | null;
  DisplayName: string | null;
}

export interface PhoneInfo {
  Id: number;
  CountryCode: string;
  AreaCode: string | null;
  Number: string;
  Extension: string | null;
  IsPrimaryPhone: boolean;
}

export interface RelationshipInfo {
  Id: number;
  Type: string;
  Status: string;
  IsEmergencyContact: boolean;
  IsPrimaryContact: boolean;
  IsStatutoryDependent: boolean;
  RelatedEmployeeId: number;
}

export interface ErrorDetails {
  Errors: ErrorStep[];
}

export interface ErrorStep {
  StepName: string;
  StepError: string | null;
}

// Update Emergency Contact API Types
export interface UpdateEmergencyContactRequest {
  Id: string;
  contactId: string;
  employeeNumber: string;
  birthDate: string;
  birthCountry: string;
  creationDate: string;
  names: UpdateNameInfo[];
  contactRelationships: UpdateContactRelationship[];
  phones: UpdatePhoneInfo[];
}

export interface UpdateNameInfo {
  Id: number;
  FirstName: string;
  LastName: string;
}

export interface UpdateContactRelationship {
  Id: number;
  Type: string;
  LegislationCode: string;
  IsEmergencyContact: boolean;
  IsPrimaryContact: boolean;
}

export interface UpdatePhoneInfo {
  Id: number;
  Type: string;
  CountryCode: string;
  AreaCode: string | null;
  PhoneNumber: string;
  Extension: string | null;
  PrimaryFlag: boolean;
}

export interface UpdateEmergencyContactResponse {
  Message: string;
  Data: any;
  ErrorDetails: ErrorDetails | null;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

// Create Emergency Contact API Types
export interface CreateEmergencyContactRequest {
  Id: string;
  employeeNumber: string;
  correspondenceLanguage: string;
  birthDate: string;
  dateOfDeath: string | null;
  birthCountry: string;
  birthRegion: string;
  birthTown: string;
  names: CreateNameInfo[];
  contactRelationships: CreateContactRelationship[];
  phones: CreatePhoneInfo[];
}

export interface CreateNameInfo {
  LegislationCode: string;
  LastName: string;
  FirstName: string;
  Title: string;
  Suffix: string;
  MiddleNames: string;
}

export interface CreateContactRelationship {
  Type: string;
  LegislationCode: string;
  IsEmergencyContact: boolean;
  IsPrimaryContact: boolean;
  IsStatutoryDependent: string;
  RelatedPersonId?: string;
  PersonNumber?: string;
}

export interface CreatePhoneInfo {
  Type: string;
  CountryCode: string;
  PhoneNumber: string;
  PrimaryFlag: boolean;
  AreaCode: string;
  Extension: string;
}

export interface CreateEmergencyContactResponse {
  Message: string;
  Data: {
    Id: number;
    EmployeeNumber: string;
    BirthCountry: string;
    Country: string;
    NameInfo: Array<{
      Id: number;
      FirstName: string;
      LastName: string;
      Title: string;
      MiddleName: string;
      FullName: string;
      DisplayName: string;
    }>;
    PhoneInfo: Array<{
      Id: number;
      CountryCode: string;
      AreaCode: string;
      Number: string;
      Extension: string;
      IsPrimaryPhone: boolean;
    }>;
    RelationshipInfo: Array<{
      Id: number;
      Type: string;
      Status: string;
      IsEmergencyContact: boolean;
      IsPrimaryContact: boolean;
      IsStatutoryDependent: boolean;
    }>;
  };
  ErrorDetails: ErrorDetails | null;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}