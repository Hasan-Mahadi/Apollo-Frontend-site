import baseApi from "../baseApi";

const subscribeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPostAi: builder.mutation({
      query: (data) => ({
        url: `/ai`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useCreatePostAiMutation } = subscribeApi;
