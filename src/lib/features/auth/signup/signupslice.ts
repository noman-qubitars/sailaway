import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

export const signupUser = createAsyncThunk(
  "user/signupUser",
  async (
    credentials: { firstName: string; lastName: string; email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/user/v1/signup`,
        credentials
      );
      localStorage.setItem("user", JSON.stringify(response.data));
      return response.data;
    } catch (error: unknown) {
        const axiosError = error as AxiosError<{ message: string }>;
        console.log("AXIOS ERROR:", axiosError);
        const message = axiosError.response?.data?.message || "Your login credentials are invalid.";
        return rejectWithValue(message);
    }
  }
);

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface AuthState {
  loading: boolean;
  user: User | null;
  error: string | null;
}

const initialState: AuthState = {
  loading: false,
  user: null,
  error: null,
};

const signupSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.user = null;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error =
          action.payload === "Request failed with status code 401"
            ? "Your login credentials are invalid."
            : (action.payload as string);
      });
  },
});

export default signupSlice.reducer;