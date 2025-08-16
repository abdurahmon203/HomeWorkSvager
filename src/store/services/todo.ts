import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const toDoList = createApi({
  reducerPath: "toDoList",
  baseQuery: fetchBaseQuery({ baseUrl: "http://37.27.29.18:8001/" }),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    GetData: builder.query({
      query: () => `api/to-dos`,
      providesTags: ["Users"],
    }),
    Check: builder.mutation({
      query: (id: number) => ({
        url: `completed?id=${id}`,
        method: "PUT",
      }),
      invalidatesTags: ["Users"],
    }),
    Delete: builder.mutation({
      query: (id: number) => ({
        url: `api/to-dos?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),
    Edit: builder.mutation({
      query: (obj: any) => ({
        url: `api/to-dos/`,
        method: "PUT",
        body: obj,
      }),
      invalidatesTags: ["Users"],
    }),
    Add: builder.mutation({
      query: (obj: any) => ({
        url: `api/to-dos/`,
        method: "POST",
        body: obj,
      }),
      invalidatesTags: ["Users"],
    }),
    DeleteImage: builder.mutation({
      query: (id: number) => ({
        url: `api/to-dos/images/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});
export const {
  useGetDataQuery,
  useCheckMutation,
  useDeleteMutation,
  useEditMutation,
  useAddMutation,
  useDeleteImageMutation,
} = toDoList;
