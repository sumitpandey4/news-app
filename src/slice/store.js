import { configureStore } from "@reduxjs/toolkit";
import newsReducer from "./newsslice";

export const store = configureStore({
  reducer: {
    news: newsReducer,
  },
});