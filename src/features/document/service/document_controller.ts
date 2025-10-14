import { endPoints } from '@config/endpoints';
import { HUMAN_RESOURCES_API } from '@core/config/api_config';
/**
 * Document Controller
 *
 * API endpoints for document-related operations.
 * Uses DocumentType enum for type-safe record type specification.
 */

const extendedApi = HUMAN_RESOURCES_API.injectEndpoints({
  endpoints: builder => ({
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
        responseHandler: async (response: Response) => {
          // Handle binary response for file downloads
          const contentType = response.headers.get('content-type');
          console.log('📄 Response content type:', contentType);

          if (
            contentType?.includes('application/pdf') ||
            contentType?.includes('application/octet-stream') ||
            contentType?.includes('application/') ||
            contentType?.includes('image/') ||
            contentType?.includes('text/')
          ) {
            // For binary files, return the blob
            const blob = await response.blob();
            return {
              success: true,
              data: blob,
              contentType: contentType,
              fileName: `document_${documentId}_${attachmentId}.${
                contentType?.includes('image/') ? 'jpg' : 'pdf'
              }`,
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
      transformErrorResponse: (response: any) => {
        // Handle download-specific errors
        if (response?.data?.Message) {
          return {
            ...response,
            data: {
              ...response.data,
              Message: `Download failed: ${response.data.Message}`,
            },
          };
        }
        return response;
      },
    }),

    previewDocument: builder.mutation<
      any,
      { documentId: string; attachmentId: string; documentType?: string; }
    >({
      query: ({ documentId, attachmentId }) => ({
        url: endPoints.DOWNLOAD_DOCUMENT(
          documentId,
          attachmentId,
          true, // always preview mode
        ),
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
        },
        responseHandler: async (response: Response) => {
          const contentType = response.headers.get('content-type');
          const blob = await response.blob();
          
          // Simple extension detection
          let extension = 'pdf';
          if (contentType?.includes('image/jpeg')) extension = 'jpg';
          else if (contentType?.includes('image/png')) extension = 'png';
          else if (contentType?.includes('image/gif')) extension = 'gif';
          else if (contentType?.includes('word')) extension = 'docx';
          
          return {
            success: true,
            data: blob,
            contentType: contentType,
            fileName: `preview_${Date.now()}.${extension}`,
            extension: extension,
          };
        },
      }),
    }),

    createEmployeeRecord: builder.mutation<any, { employeeNumber: string }>({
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
      transformErrorResponse: (response: any) => {
        // Handle record creation-specific errors
        if (response?.data?.Message) {
          return {
            ...response,
            data: {
              ...response.data,
              Message: `Record creation failed: ${response.data.Message}`,
            },
          };
        }
        return response;
      },
    }),

    updateRecordDetail: builder.mutation<
      any,
      {
        employeeId: string;
        documentId: string;
        payload: {
          IssuingCountryName: string;
          RecordType: string;
          RecordNumber: string;
          ValidFrom: string;
          ValidTo: string;
          Attachments: Array<{
            AttachmentId: number;
            FileLength: number;
            Name: string;
            FileContentType: string;
            FileContent: string;
          }>;
        };
      }
    >({
      query: ({ employeeId, documentId, payload }) => ({
        url: endPoints.UPDATE_RECORD_DETAIL(employeeId, documentId),
        method: 'PATCH',
        body: payload,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
        },
      }),
      transformErrorResponse: (response: any) => {
        // Handle record update-specific errors
        if (response?.data?.Message) {
          return {
            ...response,
            data: {
              ...response.data,
              Message: `Record update failed: ${response.data.Message}`,
            },
          };
        }
        return response;
      },
    }),
  }),
  overrideExisting: true,
});

export const { useDownloadDocumentMutation, usePreviewDocumentMutation, useUpdateRecordDetailMutation, useCreateEmployeeRecordMutation } =
  extendedApi;
