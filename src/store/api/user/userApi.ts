import baseApi from "../baseApi";

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => ({
        url: `/user/get-me`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetProfileQuery } = userApi;
