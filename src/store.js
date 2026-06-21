import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./store/cartSlice";
import filterReducer from "./store/filterSlice";
import themeReducer from "./store/themeSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    filters: filterReducer,
    theme: themeReducer,
  },
});
