import { configureStore } from "@reduxjs/toolkit";
import { eventsApi } from "./eventsApi";
export const store = configureStore({
    reducer: {
        [eventsApi.reducerPath]: eventsApi.reducer,
    },
    // cache מוסיף
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(eventsApi.middleware),
});