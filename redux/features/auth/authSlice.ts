// authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  token: string;
  user: any; // Changed from string to any to store user object
  isLoading: boolean;
}

interface UserRegistrationPayload {
  token: string;
}

interface UserLoggedInPayload {
  accessToken: string;
  user: any; // Changed from string to any
}

const initialState: AuthState = {
  token: "",
  user: null,
  isLoading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userRegistration: (state, action: PayloadAction<{ token: string }>) => {
      state.token = action.payload.token;
    },
    userLoggedIn: (state, action: PayloadAction<{ accessToken: string; user: any }>) => {
      state.token = action.payload.accessToken;
      state.user = action.payload.user;
      state.isLoading = false;
    },
    userLoggedOut: (state) => {
      state.token = "";
      state.user = null;
      state.isLoading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { userRegistration, userLoggedIn, userLoggedOut, setLoading } = authSlice.actions;
export default authSlice.reducer;