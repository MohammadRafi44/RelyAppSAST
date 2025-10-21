/**
 * Document Type Enum
 *
 * Defines the possible document types that can be retrieved for an employee.
 * These values are used in API calls to specify which type of record to retrieve.
 *
 * This enum is located in core types as it's used across multiple features.
 */
export enum DocumentType {
  EDUCATION_CERTIFICATE = 'Education Certificate',
  PASSPORT = 'Passport',
  EMIRATES_ID = 'Emirates ID',
  RESIDENCE_VISA = 'Residence Visa',
  SALARY_CERTIFICATE = 'Salary Certificate',
  DRIVERS_LICENSE = 'Drivers License',
  ILOE = 'ILOE',
  WORK_PERMIT = 'Work Permit',
  DISCIPLINARY_FINAL_WARNING_LETTER = 'Disciplinary - Final Warning Letter',
  HEALTH_INSURANCE = 'Health Insurance',
}

/**
 * Document Type Values
 *
 * Array of all possible document type values for easy iteration and validation.
 */
export const DOCUMENT_TYPE_VALUES = Object.values(DocumentType);

/**
 * Document Type Labels
 *
 * Mapping of document types to their display labels for UI purposes.
 */
export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  [DocumentType.PASSPORT]: 'Passport',
  [DocumentType.EDUCATION_CERTIFICATE]: 'Education Certificate',
  [DocumentType.EMIRATES_ID]: 'Emirates ID',
  [DocumentType.RESIDENCE_VISA]: 'Residence Visa',
  [DocumentType.SALARY_CERTIFICATE]: 'Salary Certificate',
  [DocumentType.DRIVERS_LICENSE]: 'Drivers License',
  [DocumentType.HEALTH_INSURANCE]: 'Health Insurance',
  [DocumentType.ILOE]: 'ILOE',
  [DocumentType.WORK_PERMIT]: 'Work Permit',
  [DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER]:
    'Disciplinary - Final Warning Letter',
};

/**
 * Document Type Keys
 *
 * Array of document type keys for easy iteration.
 */
export const DOCUMENT_TYPE_KEYS = Object.keys(DocumentType) as Array<
  keyof typeof DocumentType
>;

/**
 * Helper function to check if a string is a valid document type
 */
export const isValidDocumentType = (value: string): value is DocumentType => {
  return DOCUMENT_TYPE_VALUES.includes(value as DocumentType);
};

/**
 * Helper function to get document type label
 */
export const getDocumentTypeLabel = (type: DocumentType): string => {
  return DOCUMENT_TYPE_LABELS[type];
};

/**
 * Get document type from string title
 */
export const getDocumentTypeFromTitle = (title: string): DocumentType => {
  const titleMap: Record<string, DocumentType> = {
    Passport: DocumentType.PASSPORT,
    'Emirates ID': DocumentType.EMIRATES_ID,
    Visa: DocumentType.RESIDENCE_VISA,
    'Drivers License': DocumentType.DRIVERS_LICENSE,
    'Salary Certificate': DocumentType.SALARY_CERTIFICATE,
    ILOE: DocumentType.ILOE,
    'Work Permit': DocumentType.WORK_PERMIT,
    'Disciplinary - Final Warning Letter':
      DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER,
  };
  return titleMap[title] || DocumentType.WORK_PERMIT; // Default fallback
};
