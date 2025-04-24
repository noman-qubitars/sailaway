import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

export const yachtDetailData = createAsyncThunk(
  "yacht/fetchYachtData",
  async (
    { id }: { id: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/yacht/v1/get-yacht-detail?id=${id}`
      );
      console.log(response.data.data, id, "testing Detail Data")
      return response.data.data;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message: string }>;
      const message =
        axiosError.response?.data?.message ||
        axiosError.message ||
        "Something went wrong";
      return rejectWithValue({ error: { message } });
    }
  }
);

export interface YachtGroup {
  id: number;
  picturesURL: string[];
  maxPersons: number;
  crewedCharterType: string;
  cabins: number;
  berthsCabin: number;
  launchedYear: number;
  location: {
    name: {
      textEN: string;
    }
  };
  name: string;
  seasonSpecificData: {
    prices: {
      price: number;
      type: string;
    }[];
  }[];
  price: number;
  type: string;
}

interface YachtState {
  loading: boolean;
  yachts: YachtGroup[];
  error: string | null;
  hasFetched: boolean;
}

const initialState: YachtState = {
  loading: false,
  yachts: [],
  error: null,
  hasFetched: false,
};

const yachtDetailSlice = createSlice({
  name: "yacht",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(yachtDetailData.pending, (state) => {
        state.loading = true;
        state.yachts = [];
        state.error = null;
      })
      .addCase(yachtDetailData.fulfilled, (state, action) => {
        state.loading = false;
        state.yachts = action.payload;
        state.hasFetched = true;
        state.error = null;
      })
      .addCase(yachtDetailData.rejected, (state, action) => {
        state.loading = false;
        state.yachts = [];
        state.error = action.payload as string;
      });
  },
});

export default yachtDetailSlice.reducer;
