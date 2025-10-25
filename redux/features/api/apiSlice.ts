// apiSlice.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn, userLoggedOut } from "../auth/authSlice";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_SERVER_URI,
    credentials: "include",
    prepareHeaders: (headers) => {
      // Ensure we're sending cookies with every request
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    refreshToken: builder.query({
      query: () => ({
        url: "/refresh", // Leading slash ensures proper URL construction
        method: "GET",
        credentials: "include" as const,
      }),
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          
          if (result.data.success && result.data.user) {
            dispatch(
              userLoggedIn({
                accessToken: result.data.accessToken,
                user: result.data.user,
              })
            );
          }
        } catch (error) {
          console.log("Token refresh error:", error);
        }
      },
    }),
    loadUser: builder.query({
      query: () => ({
        url: "/me", // Leading slash ensures proper URL construction
        method: "GET",
        credentials: "include" as const,
      }),
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          
          if (result.data.success && result.data.user) {
            dispatch(
              userLoggedIn({
                accessToken: result.data.accessToken || '',
                user: result.data.user,
              })
            );
          }
        } catch (error: any) {
          console.log("Load user error:", error);
          
          // If loading user fails with auth error, try to refresh token
          if (error?.status === 400 || error?.status === 401) {
            try {
              console.log("🔄 Attempting token refresh due to auth error...");
              const refreshResult = await dispatch(
                apiSlice.endpoints.refreshToken.initiate({})
              ).unwrap();
              
              if (refreshResult.success) {
                console.log("Token refresh successful, retrying load user...");
                // Retry loading user after token refresh
                await dispatch(
                  apiSlice.endpoints.loadUser.initiate({}, { forceRefetch: true })
                );
              } else {
                console.log(" Token refresh failed");
                dispatch(userLoggedOut());
              }
            } catch (refreshError) {
              console.log(" Token refresh failed:", refreshError);
              dispatch(userLoggedOut());
            }
          } else {
            console.log(" Other error, logging out");
            dispatch(userLoggedOut());
          }
        }
      },
    }),
  }),
});

export const { useRefreshTokenQuery, useLoadUserQuery } = apiSlice;