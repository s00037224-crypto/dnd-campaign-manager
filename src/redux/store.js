import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/authSlice";

// Global Redux store. Redux Toolkit wires in the Thunk middleware
// automatically, so all the createAsyncThunk actions just work.
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
