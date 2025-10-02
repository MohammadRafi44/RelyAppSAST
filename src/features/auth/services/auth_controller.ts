import { AGFS_COMMUNICATION_API ,COMMUNICATION_OTP_API} from "@core/config/api_config";
import { endPoints } from "@core/config/endpoints";


const extendedApi = AGFS_COMMUNICATION_API.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => ({
        url: `${endPoints.LOGIN}`,
        method:'POST',
        body:body,
        headers: {
            'Content-Type': 'application/json',
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const { 
  useLoginMutation
} = extendedApi;
