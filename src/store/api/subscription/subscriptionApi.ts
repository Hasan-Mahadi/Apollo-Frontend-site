import baseApi from "../baseApi";

const subscribtionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createSubscribtion: builder.mutation({
      query: (data) => ({
        url: `/subscription/create`,
        method: "POST",
        body: data,
      }),
    }),
    deleteSubscribtion: builder.mutation({
      query: (data) => ({
        url: `/subscription/${data?.id}`,
        method: "DELETE",
      }),
    }),
    updateSubscribtion: builder.mutation({
      query: (data) => ({
        url: `/subscription/${data?.id}`,
        method: "PATCH",
        body: data,
      }),
    }),
    getAllSubscribtion: builder.query({
      query: () => ({
        url: `/subscription`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateSubscribtionMutation,
  useDeleteSubscribtionMutation,
  useGetAllSubscribtionQuery,
  useUpdateSubscribtionMutation,
} = subscribtionApi;
