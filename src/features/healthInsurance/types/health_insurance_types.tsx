export interface HealthInsuranceRecord {
    RecordId: string;
    RecordNumber: string | null;
    ValidFrom: string;
    ValidTo: string;
    UpdatedDate: string;
    IssuingCountryName: string | null;
    Country: string;
    Category: string;
    FullName: string;
    ListName: string;
    DisplayName: string;
    Notes: string | null;
    IssuingEmirates: string;
    FileNumber: string;
    DlType: string;
    PlaceOfBirth: string;
    Attachments: any;
  }
  
  export interface HealthInsuranceData {
    EmployeeNumber: string;
    RecordType: string;
    Records: HealthInsuranceRecord[];
  }
  
  export interface HealthInsuranceResponse {
    Message: string;
    Data: HealthInsuranceData;
    ErrorDetails: any;
    IsDownStreamError: boolean;
    IsPartialSuccess: boolean;
  }