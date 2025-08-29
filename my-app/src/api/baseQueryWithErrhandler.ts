import { BaseQueryFn, FetchArgs, fetchBaseQuery, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { reset } from "./slice/authSlice";
import { hideModal, showModal } from "./slice/modalSlice";

const rawBaseQuery = fetchBaseQuery({
    baseUrl:'http://localhost:5000/',
    prepareHeaders:(header,{getState}) => {
        const token = ((getState) as any).auth.token;
        if(token) {
            header.set('Authorization',`Bearer${token}`)
        }
        return header;
    }
});

export const baseQueryErrorHandler : BaseQueryFn<string|FetchArgs,unknown,FetchBaseQueryError> = async(arg,api,extraoption) =>{
    const result = await rawBaseQuery(arg,api,extraoption);
    const errCode = result?.error?.status;
    
    switch (errCode) {
        case 401:
            api.dispatch(reset());
            break;
        default:
            api.dispatch(showModal({
                isOpenModal:true,
                title:'Network Issue',
                desc:'Something went wrong, Please try later',
                primaryBtn:'0k',
            }))
            
    }
    return result;
}