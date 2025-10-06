/**
 * Document Type Usage Examples
 *
 * This file demonstrates how to use the DocumentType enum
 * in various scenarios throughout the application.
 */

import {
  DocumentType,
  isValidDocumentType,
  getDocumentTypeLabel,
} from '../enums';
import { useGetEmployeeRecordMutation } from '../presentation/service/document_controller';

/**
 * Example 1: Using DocumentType enum in API calls
 */
export const fetchEmployeePassport = (employeeNumber: string) => {
  // Type-safe API call using enum (now a mutation for POST request)
  const [getEmployeeRecord, { data, isLoading, error }] =
    useGetEmployeeRecordMutation();

  const fetchPassport = () => {
    getEmployeeRecord({
      employeeNumber,
      recordType: DocumentType.PASSPORT, // ✅ Type-safe, autocomplete available
    });
  };

  return { fetchPassport, data, isLoading, error };
};

/**
 * Example 2: Iterating through all document types
 */
export const getAllDocumentTypes = () => {
  return Object.values(DocumentType).map(type => ({
    value: type,
    label: getDocumentTypeLabel(type),
  }));
};

/**
 * Example 3: Validating document type from user input
 */
export const validateDocumentType = (userInput: string) => {
  if (isValidDocumentType(userInput)) {
    console.log(`Valid document type: ${userInput}`);
    return userInput;
  } else {
    console.error(`Invalid document type: ${userInput}`);
    return null;
  }
};

/**
 * Example 4: Creating a document type selector
 */
export const createDocumentTypeSelector = () => {
  const documentTypes = Object.values(DocumentType).map(type => ({
    key: type,
    label: getDocumentTypeLabel(type),
    value: type,
  }));

  return documentTypes;
};

/**
 * Example 5: API call with dynamic document type
 */
export const fetchDocumentByType = (
  employeeNumber: string,
  documentType: DocumentType,
) => {
  // Type-safe API call (now a mutation for POST request)
  const [getEmployeeRecord, { data, isLoading, error }] =
    useGetEmployeeRecordMutation();

  const fetchDocument = () => {
    getEmployeeRecord({
      employeeNumber,
      recordType: documentType, // ✅ Guaranteed to be valid DocumentType
    });
  };

  return { fetchDocument, data, isLoading, error };
};

/**
 * Example 6: Switch statement with enum
 */
export const getDocumentIcon = (documentType: DocumentType) => {
  switch (documentType) {
    case DocumentType.PASSPORT:
      return 'passport-icon';
    case DocumentType.EMIRATES_ID:
      return 'emirates-id-icon';
    case DocumentType.RESIDENCE_VISA:
      return 'visa-icon';
    case DocumentType.SALARY_CERTIFICATE:
      return 'salary-icon';
    case DocumentType.DRIVERS_LICENSE:
      return 'license-icon';
    case DocumentType.HEALTH_INSURANCE:
      return 'health-icon';
    case DocumentType.WORK_PERMIT:
      return 'work-permit-icon';
    case DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER:
      return 'warning-icon';
    default:
      return 'default-icon';
  }
};
