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
  Data: {
    AccessToken: string;
    TokenType: string;
    ExpiresAt: number;
    RefreshToken: string;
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

// Resend SMS OTP API Types
export interface ResendSmsOtpRequest {
  OtpId: string;
  SMSConfig: {
    Provider: string;
    Priority: number;
  };
}

export interface ResendSmsOtpResponse {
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
