import baseApi from "../baseApi";

const commentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createComment: builder.mutation({
      query: (data) => ({
        url: `/comment`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["POST"],
    }),
    createReaction: builder.mutation({
      query: (data) => ({
        url: `/reaction`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["POST"],
    }),
    updateComment: builder.mutation({
      query: (data) => ({
        url: `/comment/${data?.commentId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["POST"],
    }),
    getAllComment: builder.query({
      query: (data) => ({
        url: `/comment/${data?.postId}`,
        method: "GET",
      }),
      providesTags: ["POST"],
    }),
  }),
});

export const {
  useCreateCommentMutation,
  useGetAllCommentQuery,
  useCreateReactionMutation,
  useUpdateCommentMutation,
} = commentApi;
