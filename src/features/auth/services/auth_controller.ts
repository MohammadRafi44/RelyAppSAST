import { Api } from "@core/config/api_config";
import { endPoints } from "@core/config/endpoints";


const extendedApi = Api.injectEndpoints({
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
  useLoginMutation,
} = extendedApi;
