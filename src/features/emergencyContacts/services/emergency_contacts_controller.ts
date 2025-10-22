import { endPoints } from '@core/config/endpoints';
import {
  HUMAN_RESOURCES_EMPLOYEE_API,
  HUMAN_RESOURCES_EMPLOYEE_BASE_URL,
} from '@core/config/api_config';
import {
  EmergencyContactsRequest,
  EmergencyContactsResponse,
  EmergencyContactsData,
  UpdateEmergencyContactRequest,
  UpdateEmergencyContactResponse,
  CreateEmergencyContactRequest,
  CreateEmergencyContactResponse,
} from '../types/api_types';
import { API_TAGS } from '@core/config/api_tags';
import { setEmergencyContacts } from 'src/features/auth/state/auth_slice';

const extendedApi = HUMAN_RESOURCES_EMPLOYEE_API.injectEndpoints({
  endpoints: builder => ({
    // Get Emergency Contacts
    getEmergencyContacts: builder.query<
      EmergencyContactsResponse,
      EmergencyContactsRequest
    >({
      queryFn: async (
        { employeeNumber, details },
        { getState, dispatch },
        extraOptions,
        baseQuery,
      ) => {
        try {
          const result = await baseQuery({
            url: endPoints.GET_EMERGENCY_CONTACTS(employeeNumber),
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-cache',
              'Ocp-Apim-Subscription-Key': '8c7d760e030a4d5da3c56c0653ce14c8', // Emergency contacts specific key
            },
            body: {
              Details: details || ['contactRelationships', 'names', 'phones'],
            },
          });

          if (result.error) {
            return { error: result.error };
          }

          const responseData = result.data as EmergencyContactsResponse;

          // Dispatch emergency contacts to auth state
          dispatch(setEmergencyContacts(responseData.Data));
          console.log(
            'Emergency contacts response data to be added to auth state',
            responseData,
          );

          return { data: responseData };
        } catch (error) {
          return { error: { status: 'FETCH_ERROR', error: String(error) } };
        }
      },
      providesTags: [API_TAGS.HUMAN_RESOURCES_EMPLOYEE.EMERGENCY_CONTACTS],
    }),
    // Update Emergency Contact
    updateEmergencyContact: builder.mutation<
      UpdateEmergencyContactResponse,
      UpdateEmergencyContactRequest
    >({
      queryFn: async (
        {
          Id,
          contactId,
          employeeNumber,
          birthDate,
          birthCountry,
          creationDate,
          names,
          contactRelationships,
          phones,
        },
        { getState, dispatch },
        extraOptions,
        baseQuery,
      ) => {
        try {
          const requestBody = {
            EmployeeNumber: employeeNumber,
            BirthDate: birthDate,
            BirthCountry: birthCountry,
            CreationDate: creationDate,
            Names: names,
            ContactRelationships: contactRelationships,
            Phones: phones,
          };

          console.log(
            '[Update Emergency Contact] Request Body:',
            JSON.stringify(requestBody, null, 2),
          );
          console.log(
            '[Update Emergency Contact] URL:',
            endPoints.UPDATE_EMERGENCY_CONTACT(Id, contactId),
          );

          const result = await baseQuery({
            url: endPoints.UPDATE_EMERGENCY_CONTACT(Id, contactId),
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-cache',
              'Ocp-Apim-Subscription-Key': '8c7d760e030a4d5da3c56c0653ce14c8', // Emergency contacts specific key
            },
            body: requestBody,
          });

          if (result.error) {
            return { error: result.error };
          }

          const responseData = result.data as UpdateEmergencyContactResponse;
          console.log('Emergency contact updated successfully:', responseData);

          return { data: responseData };
        } catch (error) {
          return { error: { status: 'FETCH_ERROR', error: String(error) } };
        }
      },
      invalidatesTags: [API_TAGS.HUMAN_RESOURCES_EMPLOYEE.EMERGENCY_CONTACTS],
    }),
    // Create Emergency Contact
    createEmergencyContact: builder.mutation<
      CreateEmergencyContactResponse,
      CreateEmergencyContactRequest
    >({
      queryFn: async (
        {
          Id,
          employeeNumber,
          correspondenceLanguage,
          birthDate,
          dateOfDeath,
          birthCountry,
          birthRegion,
          birthTown,
          names,
          contactRelationships,
          phones,
        },
        { getState, dispatch },
        extraOptions,
        baseQuery,
      ) => {
        try {
          const requestBody = {
            names: names,
            contactRelationships: contactRelationships,
            phones: phones,
          };
          console.log(
            '[Create Emergency Contact] Request Body:',
            JSON.stringify(requestBody, null, 2),
          );
          console.log(
            '[Create Emergency Contact] URL:',
            endPoints.CREATE_EMERGENCY_CONTACT(Id),
          );

          const result = await baseQuery({
            url: endPoints.CREATE_EMERGENCY_CONTACT(Id),
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-cache',
              'Ocp-Apim-Subscription-Key': '8c7d760e030a4d5da3c56c0653ce14c8', // Emergency contacts specific key
            },
            body: requestBody,
          });

          if (result.error) {
            return { error: result.error };
          }

          const responseData = result.data as CreateEmergencyContactResponse;
          console.log('Emergency contact created successfully:', responseData);

          return { data: responseData };
        } catch (error) {
          return { error: { status: 'FETCH_ERROR', error: String(error) } };
        }
      },
      invalidatesTags: [API_TAGS.HUMAN_RESOURCES_EMPLOYEE.EMERGENCY_CONTACTS],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetEmergencyContactsQuery,
  useUpdateEmergencyContactMutation,
  useCreateEmergencyContactMutation,
} = extendedApi;
