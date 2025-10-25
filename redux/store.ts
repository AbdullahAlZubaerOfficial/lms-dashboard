// store.ts
'use client'
import { configureStore } from "@reduxjs/toolkit"
import { apiSlice } from "./features/api/apiSlice"
import authSlice from "./features/auth/authSlice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authSlice
  },
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware)
});

// Initialize app with proper sequence
const initializeApp = async () => {
  // Only run on client side
  if (typeof window === 'undefined') return;
  
  try {
    console.log("🚀 Starting app initialization...");
    console.log("API Base URL:", process.env.NEXT_PUBLIC_SERVER_URI);
    
    // Step 1: Try to refresh token first (this sets fresh cookies)
    console.log("🔄 Step 1: Refreshing token...");
    const refreshResult = await store.dispatch(
      apiSlice.endpoints.refreshToken.initiate({}, { forceRefetch: true })
    );

    // Step 2: Check if refresh was successful and load user
    if (refreshResult.data?.success) {
      console.log("✅ Token refresh successful");
      console.log("🔄 Step 2: Loading user data...");
      
      await store.dispatch(
        apiSlice.endpoints.loadUser.initiate({}, { forceRefetch: true })
      );
      
      console.log("✅ App initialization complete");
    } else {
      console.log("ℹ️ No active session found");
    }
  } catch (error) {
    console.log("🚨 App initialization error:", error);
  }
};

// Initialize when store is ready
if (typeof window !== 'undefined') {
  initializeApp();
}