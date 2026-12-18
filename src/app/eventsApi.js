const API_KEY = "Ayala-Daitch";
import {createApi ,fetchBaseQuery } from "@reduxjs/toolkit/query/react";
//========================================
export const eventsApi  = createApi({
    reducerPath: 'eventsApi ',
    tagTypes: ['Events'], // סוגי תגים לניהול המטמון
    baseQuery: fetchBaseQuery({
    baseUrl: "https://adi-teacher-api.onrender.com",
    prepareHeaders: (headers) => {
        headers.set("x-api-key", API_KEY);
        return headers;
    },
    }),
    // נקודת קצה - כתובת מלאה בשרת
    endpoints: builder1 => ({
        getEvents: builder1.query({
            query: () => '/events', // המשך כתובת בשרת
            providesTags: ["Events"] // סימון ארועים במטמון
        }),
        // GET get by id
        // getRecipeById: builder1.query({
        //     query: (id) => `/${id}`,
        //     providesTags: (_result, _error, id) => [{ type: 'Recipe', id }] // סימון מתכון לפי מזהה
        // }),
        // POST add
        addEvent: builder1.mutation({
            query: (newE) => ({
                url: '/events ',
                method: 'POST',
                body: newE
            }),
            invalidatesTags: ["Events"] // רענון ארועים לאחר הוספה
        }),
        // // PUT/PATCH update
        // updateRecipe: builder1.mutation({
        //     query: (updatedR) => ({
        //         url: `/${updatedR.id}`,
        //         method: 'PUT',
        //         body: updatedR
        //     }),
        //     invalidatesTags: (_result, _error, updatedRecipe) => [
        //         // רענון הרשימה והמתכון המעודכן
        //         { type: 'Recipes', id: 'LIST' },
        //         { type: 'Recipe', id: updatedRecipe.id }
        //     ]
        // }),
        // // DELETE delete
        // deleteRecipe: builder1.mutation({
        //     query: (id) => ({
        //         url: `/${id}`,
        //         method: 'DELETE',
        //     }),
        //     invalidatesTags: (_result, _error, id) => [
        //         // רענון הרשימה והסרת המתכון שנמחק מהמטמון
        //         { type: 'Recipes', id: 'LIST' },
        //         { type: 'Recipe', id }
        //     ]
        // }),
    })
});

// `createApi` create custom hooks - use... לכל אנדפוינט

// ייצוא ה-hooks של RTK Query לשימוש ברכיבים
export const {
    useGetEventsQuery,
    useAddEventMutation,
} = eventsApi ;


// =========================================
