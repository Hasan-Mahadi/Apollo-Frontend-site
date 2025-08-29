import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../store";

interface IUser {
  userId: string;
  email: string;
  fullName: string;
  userName: string;
  role: "USER" | "ADMIN" | "PREMIUM";
  iat: number;
  exp: number;
  profilePhoto?: string;
  subscriptionName?: string;
}

interface AuthState {
  user: IUser | null;
  accessToken: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
    },
  },
});

export const selectUser = (state: RootState) => state.auth.user;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;

export const { logout, login } = authSlice.actions;
export default authSlice.reducer;
