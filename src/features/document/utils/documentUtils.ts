/**
 * Document Utilities
 *
 * Utility functions for processing document data from API responses.
 */

export interface DocumentId {
  recordId: string;
  attachmentId: number;
  recordNumber: string;
  fullName: string;
  validFrom: string;
  validTo: string;
  issuingCountry: string;
  placeOfBirth: string;
}

export interface EmployeeRecordResponse {
  Message: string;
  Data: {
    EmployeeNumber: string;
    RecordType: string;
    Records: Array<{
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
      Attachments: Array<{
        RecordId: string;
        AttachmentId: number;
        FileLength: number | null;
        Name: string | null;
        Description: string;
        FileLink: string | null;
        ContentType: string | null;
        UniqueAttchmentId: string;
      }>;
    }>;
  };
  ErrorDetails: any;
  IsDownStreamError: boolean;
  IsPartialSuccess: boolean;
}

/**
 * Type guard to check if response is valid EmployeeRecordResponse
 */
export const isValidDocumentResponse = (
  response: any,
): response is EmployeeRecordResponse => {
  return (
    response &&
    typeof response === 'object' &&
    response.Data &&
    Array.isArray(response.Data.Records)
  );
};

/**
 * Extract document IDs from API response
 */
export const extractDocumentIds = (
  response: EmployeeRecordResponse,
): DocumentId[] => {
  const extractedData: DocumentId[] = [];

  if (isValidDocumentResponse(response) && response.Data?.Records) {
    response.Data.Records.forEach(record => {
      if (record.Attachments) {
        record.Attachments.forEach(attachment => {
          if (record.RecordId && attachment.AttachmentId) {
            extractedData.push({
              recordId: record.RecordId,
              attachmentId: attachment.AttachmentId,
              recordNumber: record.RecordNumber || 'N/A',
              fullName: record.FullName || 'N/A',
              validFrom: record.ValidFrom || 'N/A',
              validTo: record.ValidTo || 'N/A',
              issuingCountry: record.IssuingCountryName || 'N/A',
              placeOfBirth: record.PlaceOfBirth || 'N/A',
            });
          }
        });
      }
    });
  }

  return extractedData;
};

/**
 * Format document details for display
 */
export const formatDocumentDetails = (record: any) => {
  return {
    recordNumber: record.RecordNumber || 'N/A',
    fullName: record.FullName || 'N/A',
    validFrom: record.ValidFrom || 'N/A',
    validTo: record.ValidTo || 'N/A',
    issuingCountry: record.IssuingCountryName || 'N/A',
    placeOfBirth: record.PlaceOfBirth || 'N/A',
    updatedDate: record.UpdatedDate || 'N/A',
  };
};

/**
 * Get first document ID from response
 */
export const getFirstDocumentId = (
  response: EmployeeRecordResponse,
): DocumentId | null => {
  const documentIds = extractDocumentIds(response);
  return documentIds.length > 0 ? documentIds[0] : null;
};

/**
 * Filter documents by attachment name
 */
export const filterDocumentsByName = (
  response: EmployeeRecordResponse,
  nameFilter: string,
): DocumentId[] => {
  const allDocuments = extractDocumentIds(response);

  return allDocuments.filter(doc => {
    // This would need to be enhanced based on actual attachment data structure
    return doc.recordNumber.toLowerCase().includes(nameFilter.toLowerCase());
  });
};

/**
 * Get document statistics
 */
export const getDocumentStats = (response: EmployeeRecordResponse) => {
  if (!isValidDocumentResponse(response)) {
    return {
      totalRecords: 0,
      totalAttachments: 0,
      recordTypes: [],
    };
  }

  const totalRecords = response.Data.Records.length;
  const totalAttachments = response.Data.Records.reduce(
    (sum, record) => sum + (record.Attachments?.length || 0),
    0,
  );
  const recordTypes = [...new Set(response.Data.Records.map(r => r.Category))];

  return {
    totalRecords,
    totalAttachments,
    recordTypes,
  };
};
