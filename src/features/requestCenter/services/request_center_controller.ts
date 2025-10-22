import { endPoints } from '@config/endpoints';
import { HUMAN_RESOURCES_UTILITY_API } from '@core/config/api_config';
/**
 * Request Center Controller
 *
 * API endpoints for request center-related operations.
 * Uses type enum for type-safe record type specification.
 */

const extendedApi = HUMAN_RESOURCES_UTILITY_API.injectEndpoints({
  endpoints: builder => ({
    getLOVDetails: builder.mutation<any, { type: string }>({
      query: ({ type }) => ({
        url: endPoints.GET_LOOK_UP_VALUES(type),
        method: 'POST',
        // body: {
        //   RecordType: 'Salary Certificate',
        // },
        headers: {
          'application-id': 1,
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

export const { useGetLOVDetailsMutation } = extendedApi;
