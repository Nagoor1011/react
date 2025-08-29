import { createSlice } from "@reduxjs/toolkit"

interface AuthState {
    token:string|null,
    user:any|null
}

const initialState : AuthState = {
    token:null,
    user:null
}

export const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers: {
        setToken :(state,action) =>{
            state.token = action.payload.token;
            state.user = action.payload.user;
        },
        reset :(state)=>{
            state.token = null;
            state.user = null;
        }
    }
});

export const {setToken,reset} = authSlice.actions;
export const authReducer = authSlice.reducer;
