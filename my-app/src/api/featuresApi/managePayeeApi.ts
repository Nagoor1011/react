import { baseApi } from "../baseApi";

const managePayeeApi = baseApi.injectEndpoints({
  endpoints:(builder)=>({
    addPayee:builder.mutation({
        query:(body)=>({
            url:'beneficiary/v1/add',
            method:'POST',
            body
        })
    }),
    getPayees : builder.query<any[],void>({
        query:()=> 'beneficiary/v1'
    }),

    updatePayee : builder.mutation({
        query :(body)=>({
            url:'beneficiary/v1',
            method:'PUT',
            body
        })
    }),

    deletePayee : builder.mutation({
        query  :(body) =>({
            url:'beneficiary/v1',
            method:'DELETE',
            body
        })
    })
  })
})

export const  {useDeletePayeeMutation,useUpdatePayeeMutation,useGetPayeesQuery, useAddPayeeMutation } = managePayeeApi;