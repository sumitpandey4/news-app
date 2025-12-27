import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchNewsApi } from "../components/api/api";

const initialState = {
  news: [],
};
export const fetchNews = createAsyncThunk(
  "news/fetchNews",
  async ({ query }, { rejectWithValue }) => {
    try {
      return await fetchNewsApi({ query });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
export const newsSlice = createSlice({
  name: "News",
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
  },
   extraReducers:(builder)=>{
    builder
    .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;
        state.news = action.payload;
      })
   }
});

export const { setQuery } = newsSlice.actions;
export default newsSlice.reducer;
