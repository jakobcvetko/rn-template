import { configureStore } from "@reduxjs/toolkit";

import counterSlice from "../modules/auth/slices/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterSlice,
  },
});
