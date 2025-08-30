import baseApi from "../baseApi";

const postApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPost: builder.mutation({
      query: (data) => ({
        url: `/post`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["POST"],
    }),
    getAllPost: builder.query({
      query: () => ({
        url: `/post`,
        method: "GET",
      }),
      providesTags: ["POST"],
    }),
    getSinglePost: builder.query({
      query: (data) => ({
        url: `/post/${data?.id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreatePostMutation,
  useGetAllPostQuery,
  useGetSinglePostQuery,
} = postApi;
