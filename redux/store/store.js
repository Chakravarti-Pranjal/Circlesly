import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slice/sclices";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
