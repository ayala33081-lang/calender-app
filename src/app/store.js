import { configureStore } from "@reduxjs/toolkit";
import { eventsApi } from "../app/eventsApi";
export const store = configureStore({
    reducer: {
        [eventsApi.reducerPath]: eventsApi.reducer,
    },
    // cache מוסיף
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(eventsApi.middleware),
});