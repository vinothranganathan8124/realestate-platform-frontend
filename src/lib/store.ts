import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "@/lib/api";

export const makeStore = () => configureStore({ reducer: { [apiSlice.reducerPath]: apiSlice.reducer }, middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware) });
export type AppStore = ReturnType<typeof makeStore>;
