export const endPoints = {
  //AGFS_COMMUNICATION_API
  GENERATE_AND_SENDOTP: '/otp/generate',
  VERIFY_OTP: '/otp/verification',
  RESEND_SMS_OTP: '/ResendSMSOTP',

  //COMMUNICATION_OTP_API
  SEND_OTP: '/api/otp/send',

  //HUMAN_RESOURCES_EMPLOYEE_API
  RETRIEVE_EMPLOYEE_RECORD: (employeeNumber: string, recordType: string) =>
    `/${employeeNumber}/documents/${recordType}?&limit=5&offset=0`,
  DOWNLOAD_DOCUMENT: (
    employeeNumber: string,
    documentId: string,
    attachmentId: string,
    isForPreview: boolean = false,
  ) =>
    `/${employeeNumber}/document/${documentId}/download/${attachmentId}?isForPreview=${isForPreview}`,
  CREATE_EMPLOYEE_RECORD: (employeeNumber: string) =>
    `/${employeeNumber}/documents`,
  GET_PROFILE_PICTURE: (employeeNumber: string) =>
    `/${employeeNumber}/profile-picture`,
  UPDATE_PROFILE_PICTURE: (employeeNumber: string, photoId: string) =>
    `/${employeeNumber}/profile-picture/${photoId}`,
  GET_EMPLOYEE_DETAILS: (employeeNumber: string) => `/${employeeNumber}`,
  GET_EMERGENCY_CONTACTS: (employeeNumber: string) =>
    `/${employeeNumber}/contacts`,
  UPDATE_EMERGENCY_CONTACT: (employeeNumber: string, contactId: string) =>
    `/${employeeNumber}/contacts/${contactId}`,
  CREATE_EMERGENCY_CONTACT: (employeeId: string) =>
    `/${employeeId}/contacts/create`,
  UPDATE_RECORD_DETAIL: (employeeId: number, documentId: number) =>
    `/${employeeId}/documents/${documentId}`,

  //HUMAN_RESOURCES_EMPLOYEE_API
  GET_LOOK_UP_VALUES: (type: string) => `/lov/${type}`,
};
