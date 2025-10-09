import { endPoints } from '@config/endpoints';
import { HUMAN_RESOURCES_API } from '@core/config/api_config';
import { DocumentType } from '../enums';

/**
 * Document Controller
 *
 * API endpoints for document-related operations.
 * Uses DocumentType enum for type-safe record type specification.
 */

const extendedApi = HUMAN_RESOURCES_API.injectEndpoints({
  endpoints: builder => ({
    getEmployeeRecord: builder.mutation<
      any,
      { employeeNumber: string; recordType: DocumentType }
    >({
      query: ({ employeeNumber, recordType }) => ({
        url: endPoints.RETRIEVE_EMPLOYEE_RECORD(employeeNumber, recordType),
        method: 'POST',
        body: {
          Details: ['attachments'],
        },
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
        },
      }),
    }),

    downloadDocument: builder.mutation<
      any,
      { documentId: string; attachmentId: string; isForPreview?: boolean }
    >({
      query: ({ documentId, attachmentId, isForPreview = false }) => ({
        url: endPoints.DOWNLOAD_DOCUMENT(
          documentId,
          attachmentId,
          isForPreview,
        ),
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
        },
        responseHandler: async (response) => {
          // Handle binary response for file downloads
          const contentType = response.headers.get('content-type');
          console.log('📄 Response content type:', contentType);
          
          if (contentType?.includes('application/pdf') || 
              contentType?.includes('application/octet-stream') ||
              contentType?.includes('application/') ||
              contentType?.includes('image/') ||
              contentType?.includes('text/')) {
            // For binary files, return the blob
            const blob = await response.blob();
            return {
              success: true,
              data: blob,
              contentType: contentType,
              fileName: `document_${documentId}_${attachmentId}.${contentType?.includes('image/') ? 'jpg' : 'pdf'}`,
            };
          } else {
            // For JSON responses, parse normally
            const text = await response.text();
            try {
              return JSON.parse(text);
            } catch {
              return { success: true, data: text };
            }
          }
        },
      }),
    }),

    createEmployeeRecord: builder.mutation<
      any,
      { employeeNumber: string }
    >({
      query: ({ employeeNumber }) => ({
        url: endPoints.CREATE_EMPLOYEE_RECORD(employeeNumber),
        method: 'POST',
        body: {
          RecordType: 'Salary Certificate',
        },
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const { 
  useGetEmployeeRecordMutation, 
  useDownloadDocumentMutation,
  useCreateEmployeeRecordMutation 
} = extendedApi;
