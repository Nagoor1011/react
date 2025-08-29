import { baseApi } from "../baseApi";

export const authApi = baseApi.injectEndpoints({
    endpoints:(builder) =>({
        register:builder.mutation({
            query:(body)=>({
                url:'auth/register',
                method:'POST',
                body
            })
        }),
        login:builder.mutation({
            query:(body)=>({
                url:'auth/login',
                method:'POST',
                body
            })
        }),
        submitRegistration:builder.mutation({
            query:(formData)=>({
                url:'auth/v1/registration',
                method:'POST',
                body:formData
            })
        }),
        loginV1: builder.mutation({
            query:(body)=>({
                url:'auth/v1/login',
                method:'POST',
                body
            })
        })
    })
});

export const {useRegisterMutation, useLoginMutation,useSubmitRegistrationMutation,useLoginV1Mutation} = authApi;