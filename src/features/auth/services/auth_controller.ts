import { AGFS_COMMUNICATION_API ,COMMUNICATION_OTP_API} from "@core/config/api_config";
import { endPoints } from "@core/config/endpoints";
import { OtpGenerateRequest, OtpGenerateResponse, OtpVerifyRequest, OtpVerifyResponse } from "../types/api_types";


const extendedApi = AGFS_COMMUNICATION_API.injectEndpoints({
  endpoints: (builder) => ({
    generateOtp: builder.mutation<OtpGenerateResponse, OtpGenerateRequest>({
      query: ({ employeeNumber }) => ({
        url: `${endPoints.GENERATE_AND_SENDOTP}/${employeeNumber}`,
        method:'POST',
        headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
            'Ocp-Apim-Subscription-Key': 'dfcaa2a9d3a543f5ae165c11ced90e51',
        },
      }),
    }),
    verifyOtp: builder.mutation<OtpVerifyResponse, OtpVerifyRequest>({
      query: (body) => ({
        url: endPoints.VERIFY_OTP,
        method:'POST',
        body: body,
        headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
            'Ocp-Apim-Subscription-Key': 'dfcaa2a9d3a543f5ae165c11ced90e51',
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const { 
  useGenerateOtpMutation,
  useVerifyOtpMutation
} = extendedApi;
