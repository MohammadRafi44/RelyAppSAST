import {
  AGFS_COMMUNICATION_API,
  COMMUNICATION_OTP_API,
} from '@core/config/api_config';
import { endPoints } from '@core/config/endpoints';
import {
  OtpGenerateRequest,
  OtpGenerateResponse,
  OtpVerifyRequest,
  OtpVerifyResponse,
  ResendSmsOtpRequest,
  ResendSmsOtpResponse,
} from '../types/api_types';
import { getDeviceUniqueId } from '@utils/helper_functions';

const extendedApi = AGFS_COMMUNICATION_API.injectEndpoints({
  endpoints: builder => ({
    generateOtp: builder.mutation<OtpGenerateResponse, OtpGenerateRequest>({
      query: ({ employeeNumber }) => {
        const url = `${endPoints.GENERATE_AND_SENDOTP}/${employeeNumber}`;
        const headers = {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'dfcaa2a9d3a543f5ae165c11ced90e51',
        };

        console.log('[Generate OTP] Full URL:', url);
        console.log('[Generate OTP] Headers:', headers);
        console.log('[Generate OTP] Body:', { employeeNumber });

        return {
          url,
          method: 'POST',
          headers,
        };
      },
    }),
    verifyOtp: builder.mutation<OtpVerifyResponse, OtpVerifyRequest>({
      query: body => {
        const url = endPoints.VERIFY_OTP;
        const headers = {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': 'dfcaa2a9d3a543f5ae165c11ced90e51',
        };

        console.log('[Verify OTP] Full URL:', url);
        console.log('[Verify OTP] Headers:', headers);
        console.log('[Verify OTP] Body:', body);

        return {
          url,
          method: 'POST',
          body: body,
          headers,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGenerateOtpMutation, useVerifyOtpMutation } = extendedApi;

const extendedApiForCommunication = COMMUNICATION_OTP_API.injectEndpoints({
  endpoints: builder => ({
    resendSmsOtp: builder.mutation<ResendSmsOtpResponse, ResendSmsOtpRequest>({
      query: body => {
        const url = endPoints.RESEND_SMS_OTP;
        const headers = {
          'Cache-Control': 'no-cache',
          'Ocp-Apim-Subscription-Key': '5fd6583d8dca4635be76fb1beb266946',
          'Organization-Unit': 'AGFS',
          'Bussiness-Unit': 'FACILITIES',
          Channel: 'API',
          Source: 'MOBILEAPP',
          'Content-Type': 'application/json',
          'application-id': 1,
        };

        console.log('[Resend SMS OTP] Full URL:', url);
        console.log('[Resend SMS OTP] Headers:', headers);

        return {
          url,
          method: 'POST',
          headers,
          body: body,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useResendSmsOtpMutation } = extendedApiForCommunication;
