import baseApi from "../baseApi";

const subscribeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createSubscribe: builder.mutation({
      query: (data) => ({
        url: `/subscribe`,
        method: "POST",
        body: data,
      }),
    }),
    deleteSubscribe: builder.mutation({
      query: (data) => ({
        url: `/subscribe/${data?.id}`,
        method: "DELETE",
      }),
    }),
    getAllSubscribe: builder.query({
      query: () => ({
        url: `/subscribe`,
        method: "GET",
      }),
    }),
    createContact: builder.mutation({
      query: (data) => ({
        url: `/contact/send-message`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useCreateSubscribeMutation,
  useCreateContactMutation,
  useGetAllSubscribeQuery,
  useDeleteSubscribeMutation,
} = subscribeApi;
