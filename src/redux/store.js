import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducer/authReducer.js";
import monsterReducer from "./reducer/monsterReducer.js";
import characterReducer from "./reducer/characterReducer.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    monsters: monsterReducer,
    characters: characterReducer,
  },
});
