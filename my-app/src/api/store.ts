import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./baseApi";
import { authReducer  } from "./slice/authSlice";
import { modalReducer } from "./slice/modalSlice";

export const store = configureStore({
    reducer:{
        [baseApi.reducerPath]:baseApi.reducer,
        auth: authReducer,
        modal:modalReducer
    },
    middleware :(getDefaultMiddlerware)=>
        getDefaultMiddlerware().concat(baseApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
