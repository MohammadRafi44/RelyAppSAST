// OTP Generation API Types
export interface OtpGenerateRequest {
  employeeNumber: string;
}

export interface OtpGenerateResponse {
  Message: string;
  Data: {
    OtpId: string;
  } | null;
  ErrorDetails: {
    Errors: Array<{
      StepName: string;
      StepError: string;
    }>;
  } | null;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

// OTP Verification API Types
export interface OtpVerifyRequest {
  OtpId: string;
  Secret: string;
  Otp: string;
}

export interface OtpVerifyResponse {
  Message: string;
  Data: any | null;
  ErrorDetails: {
    Errors: Array<{
      StepName: string;
      StepError: string;
    }>;
  } | null;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}
