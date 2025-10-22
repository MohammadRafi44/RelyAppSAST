import { endPoints } from '@config/endpoints';
import { HUMAN_RESOURCES_EMPLOYEE_API } from '@core/config/api_config';
import { DocumentType } from '@core/types/DocumentType';

/**
 * Employee Service
 *
 * Core service for employee-related API operations.
 * This service contains functions that are used across multiple features.
 */

const extendedApi = HUMAN_RESOURCES_EMPLOYEE_API.injectEndpoints({
  endpoints: builder => ({
    getEmployeeRecord: builder.mutation<
      any,
      { employeeNumber: string; recordType: DocumentType }
    >({
      query: ({ employeeNumber, recordType }) => ({
        url: endPoints.RETRIEVE_EMPLOYEE_RECORD(employeeNumber, recordType),
        method: 'POST',
        body: {
          Details: ['attachments', 'documentRecordsDFF'],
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

export const { useGetEmployeeRecordMutation } = extendedApi;
