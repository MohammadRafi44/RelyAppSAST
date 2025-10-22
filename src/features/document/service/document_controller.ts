import { endPoints } from '@config/endpoints';
import { HUMAN_RESOURCES_EMPLOYEE_API } from '@core/config/api_config';
/**
 * Document Controller
 *
 * API endpoints for document-related operations.
 * Uses DocumentType enum for type-safe record type specification.
 */

const extendedApi = HUMAN_RESOURCES_EMPLOYEE_API.injectEndpoints({
  endpoints: builder => ({
    downloadDocument: builder.mutation<
      any,
      {
        employeeNumber: string;
        documentId: string;
        attachmentId: string;
        isForPreview?: boolean;
        documentType: string;
      }
    >({
      query: ({
        employeeNumber,
        documentId,
        attachmentId,
        isForPreview = false,
        documentType,
      }) => ({
        url: endPoints.DOWNLOAD_DOCUMENT(
          employeeNumber,
          documentId,
          attachmentId,
          isForPreview,
        ),
        method: 'GET',
        headers: {
          'application-id': 1,
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
          RecordType: documentType,
        },
        responseHandler: async (response: Response) => {
          // Handle binary response for file downloads
          const contentType = response.headers.get('content-type');
          const contentDisposition = response.headers.get(
            'content-disposition',
          );

          console.log('📄 Response content type:', contentType);
          console.log('📄 Content disposition:', contentDisposition);

          // Try to get filename from Content-Disposition header
          let originalFileName = 'document';
          if (contentDisposition) {
            const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(
              contentDisposition,
            );
            if (matches?.[1]) {
              originalFileName = matches[1].replace(/['"]/g, '');
            }
          }

          // Determine correct extension from content-type
          let extension = 'pdf';
          if (
            contentType?.includes('wordprocessingml.document') ||
            contentType?.includes('msword')
          ) {
            extension = 'docx';
          } else if (contentType?.includes('ms-word')) {
            extension = 'doc';
          } else if (
            contentType?.includes('spreadsheetml.sheet') ||
            contentType?.includes('ms-excel')
          ) {
            extension = 'xlsx';
          } else if (
            contentType?.includes('presentationml.presentation') ||
            contentType?.includes('ms-powerpoint')
          ) {
            extension = 'pptx';
          } else if (contentType?.includes('image/jpeg')) {
            extension = 'jpg';
          } else if (contentType?.includes('image/png')) {
            extension = 'png';
          } else if (contentType?.includes('image/gif')) {
            extension = 'gif';
          } else if (contentType?.includes('text/plain')) {
            extension = 'txt';
          } else if (contentType?.includes('application/pdf')) {
            extension = 'pdf';
          }

          if (
            contentType?.includes('application/pdf') ||
            contentType?.includes('application/octet-stream') ||
            contentType?.includes('application/') ||
            contentType?.includes('image/') ||
            contentType?.includes('text/')
          ) {
            // For binary files, return the blob
            const blob = await response.blob();

            // Use original filename if it has extension, otherwise append detected extension
            const finalFileName = originalFileName.includes('.')
              ? originalFileName
              : `${originalFileName}.${extension}`;

            return {
              success: true,
              data: blob,
              contentType: contentType,
              fileName: finalFileName,
              extension: extension,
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
      {
        employeeNumber: string;
        documentId: string;
        attachmentId: string;
        documentType?: string;
      }
    >({
      query: ({ employeeNumber, documentId, attachmentId }) => ({
        url: endPoints.DOWNLOAD_DOCUMENT(
          employeeNumber,
          documentId,
          attachmentId,
          true, // always preview mode
        ),
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'a921c07c86994e3c8d904d32f2017ae6',
          RecordType: 'DisciplinaryFinalWarningLetter',
          'application-id': 1,
        },
        responseHandler: async (response: Response) => {
          const contentType = response.headers.get('content-type');
          const contentDisposition = response.headers.get(
            'content-disposition',
          );
          const blob = await response.blob();

          // Try to get filename from Content-Disposition header
          let originalFileName = 'preview';
          if (contentDisposition) {
            const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(
              contentDisposition,
            );
            if (matches?.[1]) {
              originalFileName = matches[1].replace(/['"]/g, '');
            }
          }

          // Determine extension from content-type
          let extension = 'pdf';
          if (
            contentType?.includes('wordprocessingml.document') ||
            contentType?.includes('msword')
          ) {
            extension = 'docx';
          } else if (contentType?.includes('ms-word')) {
            extension = 'doc';
          } else if (
            contentType?.includes('spreadsheetml.sheet') ||
            contentType?.includes('ms-excel')
          ) {
            extension = 'xlsx';
          } else if (contentType?.includes('image/jpeg')) {
            extension = 'jpg';
          } else if (contentType?.includes('image/png')) {
            extension = 'png';
          } else if (contentType?.includes('image/gif')) {
            extension = 'gif';
          } else if (contentType?.includes('application/pdf')) {
            extension = 'pdf';
          }

          const finalFileName = originalFileName.includes('.')
            ? originalFileName
            : `preview_${Date.now()}.${extension}`;

          return {
            success: true,
            data: blob,
            contentType: contentType,
            fileName: finalFileName,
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
        employeeId: number;
        documentId: number;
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
      query: ({
        employeeId,
        documentId,
        payload,
      }: {
        employeeId: number;
        documentId: number;
        payload: any;
      }) => ({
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
    uploadDocumentRecord: builder.mutation<
      any,
      { employeeId: string; payload: any }
    >({
      query: ({ employeeId, payload }) => ({
        url: endPoints.CREATE_EMPLOYEE_RECORD(employeeId),
        method: 'POST',
        body: payload,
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
  }),
  overrideExisting: true,
});

export const {
  useDownloadDocumentMutation,
  usePreviewDocumentMutation,
  useUpdateRecordDetailMutation,
  useCreateEmployeeRecordMutation,
  useUploadDocumentRecordMutation,
} = extendedApi;
