// types/helpdeskTypes.ts

// Each HelpDesk Category Item (ignoring SubItems)
export interface RequestCenterCategoryItem {
  Id: number;
  Name: string;
  DisplayName: string;
  SORId: number;
  SORCode: RequestType;
  Description: string;
}

// Root JSON structure (for typing API response)
export interface RequestCenterCategoryResponse {
  Message: string;
  Data: {
    Id: number;
    Name: string;
    DisplayName: string;
    SORId: number | null;
    SORCode: string;
    Description: string;
    Items: RequestCenterCategoryItem[];
  };
  ErrorDetails: null;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

// Enum — based on "SORCode" from each Item
export enum RequestTypeEnum {
  PAYROLL_ISSUE = 'PAYROLL_ISSUE',
  ONBOARDING_QUERIES = 'ONBOARDING_QUERIES',
  GENERAL_QUERIES = 'GENERAL_QUERIES',
  BENEFITS_INQUIRIES = 'BENEFITS_INQUIRIES',
  ABSENCES = 'ABSENCES',
  EMPLOYEE_RELATIONS = 'EMPLOYEE_RELATIONS',
  PERFORMANCE_MANAGEMENT = 'PERFORMANCE_MANAGEMENT',
  LEARNING_DEVELOPMENT = 'LEARNING_DEVELOPMENT',
  RECRUITMENT_QUERIES = 'RECRUITMENT_QUERIES',
  WORKPLACE_SAFETY = 'WORKPLACE_SAFETY',
  OFFBOARDING_QUERIES = 'OFFBOARDING_QUERIES',
  POLICY_SOP_AND_GUIDELINES = 'POLICY_SOP_AND_GUIDELINES',
}

// Type alias for better flexibility
export type RequestType = keyof typeof RequestTypeEnum;

// Example of a full HelpDesk Request (if you want to extend your RequestDetails)
export interface HelpDeskRequestDetails {
  id: string;
  categoryType: RequestType;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  createdDate: string;
  updatedDate?: string;
  description?: string;
  assignedTo?: string;
  resolvedBy?: string;
}
