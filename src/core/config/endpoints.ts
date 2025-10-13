export const endPoints = {
  //AGFS_COMMUNICATION_API
  GENERATE_AND_SENDOTP: '/otp/generate',
  VERIFY_OTP: '/otp/verify',
  RESEND_SMS_OTP: '/otp/v1/ResendSMSOTP',
  //COMMUNICATION_OTP_API
  SEND_OTP: '/api/otp/send',
  //HUMAN_RESOURCES_API
  RETRIEVE_EMPLOYEE_RECORD: (employeeNumber: string, recordType: string) =>
    `/${employeeNumber}/documents/${recordType}`,
  DOWNLOAD_DOCUMENT: (
    documentId: string,
    attachmentId: string,
    isForPreview: boolean = false,
  ) =>
    `/documents/${documentId}/download/${attachmentId}?isForPreview=${isForPreview}`,
  CREATE_EMPLOYEE_RECORD: (employeeNumber: string) =>
    `/${employeeNumber}/documents`,
  GET_PROFILE_PICTURE: (employeeNumber: string) =>
    `/${employeeNumber}/profile-picture`,
  UPDATE_PROFILE_PICTURE: (employeeNumber: string, photoId: string) =>
    `/${employeeNumber}/profile-picture/${photoId}`,
  GET_EMPLOYEE_DETAILS: (employeeNumber: string) => `/${employeeNumber}`,
  UPDATE_RECORD_DETAIL: (employeeId: string, documentId: string) =>
    `/${employeeId}/documents/${documentId}`,
};
