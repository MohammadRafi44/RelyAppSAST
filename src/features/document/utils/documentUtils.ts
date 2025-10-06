/**
 * Document Utilities
 *
 * Utility functions for handling document data extraction and processing.
 */

export interface DocumentRecord {
  RecordId: string;
  RecordNumber: string;
  ValidFrom: string;
  ValidTo: string;
  UpdatedDate: string;
  IssuingCountryName: string;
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
  Attachments: DocumentAttachment[];
}

export interface DocumentAttachment {
  AttachmentId: number;
  RecordId: string;
  FileLength: number | null;
  Name: string | null;
  Description: string;
  FileLink: string | null;
  ContentType: string | null;
  UniqueAttchmentId: string;
}

export interface EmployeeRecordResponse {
  Message: string;
  IsDownStreamError: boolean;
  Data: {
    EmployeeNumber: string;
    RecordType: string;
    Records: DocumentRecord[];
  };
  errorDetails: {
    errors: Array<{
      stepName: string;
      stepError: string;
    }>;
  };
  IsPartialSuccess: boolean;
  ErrorDetails: any;
}

/**
 * Extract RecordId and AttachmentId from API response
 */
export const extractDocumentIds = (
  response: EmployeeRecordResponse,
): Array<{
  recordId: string;
  attachmentId: number;
  recordNumber: string;
  fullName: string;
  validFrom: string;
  validTo: string;
  issuingCountry: string;
  placeOfBirth: string;
}> => {
  if (!response?.Data?.Records) {
    console.warn('⚠️ No records found in API response');
    return [];
  }

  const extractedIds: Array<{
    recordId: string;
    attachmentId: number;
    recordNumber: string;
    fullName: string;
    validFrom: string;
    validTo: string;
    issuingCountry: string;
    placeOfBirth: string;
  }> = [];

  response.Data.Records.forEach((record: DocumentRecord) => {
    if (record.Attachments && record.Attachments.length > 0) {
      record.Attachments.forEach((attachment: DocumentAttachment) => {
        extractedIds.push({
          recordId: record.RecordId,
          attachmentId: attachment.AttachmentId,
          recordNumber: record.RecordNumber,
          fullName: record.FullName,
          validFrom: record.ValidFrom,
          validTo: record.ValidTo,
          issuingCountry: record.IssuingCountryName,
          placeOfBirth: record.PlaceOfBirth,
        });
      });
    } else {
      console.warn(`⚠️ No attachments found for record: ${record.RecordId}`);
    }
  });

  console.log('✅ Extracted document IDs:', extractedIds);
  return extractedIds;
};

/**
 * Get the first available document ID (for single document scenarios)
 */
export const getFirstDocumentId = (
  response: EmployeeRecordResponse,
): {
  recordId: string;
  attachmentId: number;
  recordNumber: string;
  fullName: string;
  validFrom: string;
  validTo: string;
  issuingCountry: string;
  placeOfBirth: string;
} | null => {
  const ids = extractDocumentIds(response);
  return ids.length > 0 ? ids[0] : null;
};

/**
 * Format document details for display
 */
export const formatDocumentDetails = (documentId: {
  recordId: string;
  attachmentId: number;
  recordNumber: string;
  fullName: string;
  validFrom: string;
  validTo: string;
  issuingCountry: string;
  placeOfBirth: string;
}) => {
  return {
    id: documentId.recordId,
    attachmentId: documentId.attachmentId,
    number: documentId.recordNumber,
    name: documentId.fullName,
    validFrom: new Date(documentId.validFrom).toLocaleDateString(),
    validTo: new Date(documentId.validTo).toLocaleDateString(),
    issuingCountry: documentId.issuingCountry,
    placeOfBirth: documentId.placeOfBirth,
  };
};

/**
 * Validate if the API response has valid document data
 */
export const isValidDocumentResponse = (
  response: any,
): response is EmployeeRecordResponse => {
  return (
    response &&
    response.Data &&
    response.Data.Records &&
    Array.isArray(response.Data.Records) &&
    response.Data.Records.length > 0
  );
};
