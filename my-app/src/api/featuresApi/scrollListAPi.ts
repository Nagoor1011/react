import { baseApi } from "../baseApi";

const scrollList = baseApi.injectEndpoints({
    endpoints : (builder) =>({
        fetchList : builder.query({
           query:({page,limit}) =>({
            url:`/scrollList?page=${page}&limit=${limit}`,
           })
            
        })
    })
})

export const {useLazyFetchListQuery} = scrollList;
