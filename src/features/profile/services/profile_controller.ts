import { endPoints } from '@core/config/endpoints';
import { HUMAN_RESOURCES_API } from '@core/config/api_config';
import {
  ProfilePictureResponse,
  ProfilePictureRequest,
  UpdateProfilePictureRequest,
  UpdateProfilePictureResponse,
  EmployeeDetailsRequest,
  EmployeeDetailsResponse,
} from '../types/api_types';
import { setProfilePicture, setEmployeeDetails, setEmployeeDetailsLoading, setEmployeeDetailsError } from 'src/features/auth/state/auth_slice';
import { convertBase64ToDataUrl } from '@core/utils/helper_functions';
import { API_TAGS } from '@config/api_tags';

/**
 * Profile Controller
 *
 * API endpoints for profile-related operations.
 */

const extendedApi = HUMAN_RESOURCES_API.injectEndpoints({
  endpoints: builder => ({
    // Get Profile Picture
    getProfilePicture: builder.query<
      ProfilePictureResponse,
      ProfilePictureRequest
    >({
      queryFn: async (
        { employeeNumber },
        { getState, dispatch },
        extraOptions,
        baseQuery,
      ) => {
        try {
          const result = await baseQuery({
            url: endPoints.GET_PROFILE_PICTURE(employeeNumber),
            method: 'POST',
            headers: {
              'Cache-Control': 'no-cache',
              'Ocp-Apim-Subscription-Key': 'dd00dd70959d4ded891a58b8989ff891', // Profile picture specific key
            },
          });

          if (result.error) {
            return { error: result.error };
          }

          const responseData = result.data as ProfilePictureResponse;
          const profilePictureUri = convertBase64ToDataUrl(
            responseData.Data.Content,
          );

          dispatch(setProfilePicture(profilePictureUri));

          return { data: responseData };
        } catch (error) {
          return { error: { status: 'FETCH_ERROR', error: String(error) } };
        }
      },
      providesTags: [API_TAGS.HUMAN_RESOURCES.PROFILE_PICTURE]
    }),
    // Update Profile Picture
    updateProfilePicture: builder.mutation<
      UpdateProfilePictureResponse,
      UpdateProfilePictureRequest
    >({
      queryFn: async (
        { employeeNumber, photoId, name, content },
        { getState, dispatch },
        extraOptions,
        baseQuery,
      ) => {
        try {
          const result = await baseQuery({
            url: endPoints.UPDATE_PROFILE_PICTURE(employeeNumber, photoId),
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'no-cache',
              'Ocp-Apim-Subscription-Key': 'dd00dd70959d4ded891a58b8989ff891',
            },
            body: {
              Name: name,
              Content: content,
            },
          });

          if (result.error) {
            return { error: result.error };
          }

          const responseData = result.data as UpdateProfilePictureResponse;

          // Update profile picture in auth state
          const profilePictureUri = convertBase64ToDataUrl(content);
          dispatch(setProfilePicture(profilePictureUri));

          return { data: responseData };
        } catch (error) {
          return { error: { status: 'FETCH_ERROR', error: String(error) } };
        }
      },
      invalidatesTags: [API_TAGS.HUMAN_RESOURCES.PROFILE_PICTURE]
    }),
     // Get Employee Details
     getEmployeeDetails: builder.query<
       EmployeeDetailsResponse,
       EmployeeDetailsRequest
     >({
       queryFn: async (
         { employeeNumber, details },
         { getState, dispatch },
         extraOptions,
         baseQuery,
       ) => {
         try {
           // Set loading state
           dispatch(setEmployeeDetailsLoading(true));

           const result = await baseQuery({
             url: endPoints.GET_EMPLOYEE_DETAILS(employeeNumber),
             method: 'POST',
             headers: {
               'Content-Type': 'application/json',
               'Cache-Control': 'no-cache',
               'Ocp-Apim-Subscription-Key': '8c7d760e030a4d5da3c56c0653ce14c8', // Employee details specific key
             },
             body: {
               Details: details || ['phones', 'names', 'addresses', 'emails', 'workRelationships.assignments'],
             },
           });

           if (result.error) {
             // Set error state
             dispatch(setEmployeeDetailsError(result.error?.message));
             dispatch(setEmployeeDetailsLoading(false));
             return { error: result.error };
           }

           const responseData = result.data as EmployeeDetailsResponse;

           // Dispatch employee details to auth state
           dispatch(setEmployeeDetails(responseData.Data));
           console.log('responseData to be added to auth state', responseData);
           dispatch(setEmployeeDetailsLoading(false));

           return { data: responseData };
         } catch (error) {
           // Set error state
           dispatch(setEmployeeDetailsError(String(error)));
           dispatch(setEmployeeDetailsLoading(false));
           return { error: { status: 'FETCH_ERROR', error: String(error) } };
         }
       },
       providesTags: [API_TAGS.HUMAN_RESOURCES.EMPLOYEE_DETAILS]
     }),
  }),
  overrideExisting: true,
});

export const { 
  useGetProfilePictureQuery, 
  useUpdateProfilePictureMutation,
  useGetEmployeeDetailsQuery 
} = extendedApi;
