import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';


export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:4000/' }),
  tagTypes: ['User', 'Product'],
  endpoints: (builder) => ({
    getUsers: builder.query({ query: () => 'users', providesTags: ['User'] }),
    addUser: builder.mutation({ query: (user) => ({ url: 'users', method: 'POST', body: user }), invalidatesTags: ['User'] }),
    updateUser: builder.mutation({ query: ({ id, ...user }) => ({ url: `users/${id}`, method: 'PUT', body: user }), invalidatesTags: ['User'] }),
    deleteUser: builder.mutation({ query: (id) => ({ url: `users/${id}`, method: 'DELETE' }), invalidatesTags: ['User'] }),

    getProducts: builder.query({ query: () => 'products', providesTags: ['Product'] }),
    addProduct: builder.mutation({ query: (product) => ({ url: 'products', method: 'POST', body: product }), invalidatesTags: ['Product'] }),
    updateProduct: builder.mutation({ query: ({ id, ...product }) => ({ url: `products/${id}`, method: 'PUT', body: product }), invalidatesTags: ['Product'] }),
    deleteProduct: builder.mutation({ query: (id) => ({ url: `products/${id}`, method: 'DELETE' }), invalidatesTags: ['Product'] }),
  }),
});

export const {
  useGetUsersQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation
} = apiSlice;
