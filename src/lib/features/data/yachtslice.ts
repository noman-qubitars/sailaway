import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

export const yachtData = createAsyncThunk(
  "yacht/fetchYachtData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/yacht/v1/get-all-yachts`
      );
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>;
      console.log("AXIOS ERROR:", axiosError);
      const status = axiosError.response?.status;
      const backendMessage = axiosError.response?.data?.message;

      const message =
        status === 401 ||
        status === 500 ||
        backendMessage?.toLowerCase().includes("invalid")
          ? "Failed to fetch yacht data"
          : backendMessage || "Something went wrong. Please try again.";

      return rejectWithValue(message);
    }
  }
);

interface Yacht {
  id: string;
  name: string;
}

interface YachtState {
  loading: boolean;
  yachts: Yacht[]; 
  error: string | null;
}

const initialState: YachtState = {
  loading: false,
  yachts: [],
  error: null,
};


const yachtSlice = createSlice({
  name: "yacht",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(yachtData.pending, (state) => {
        state.loading = true;
        state.yachts = [];
        state.error = null;
      })
      .addCase(yachtData.fulfilled, (state, action) => {
        state.loading = false;
        state.yachts = action.payload;
        state.error = null;
      })
      .addCase(yachtData.rejected, (state, action) => {
        state.loading = false;
        state.yachts = [];
        state.error = action.payload as string;
      });
  },
});

export default yachtSlice.reducer;
